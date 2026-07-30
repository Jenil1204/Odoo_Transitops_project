import prisma from '../lib/prisma.js';

const fail = (message, status = 422) => Object.assign(new Error(message), { status });
export async function createTrip(data) {
  return prisma.$transaction(async (tx) => {
    const [vehicle, driver] = await Promise.all([
      tx.vehicle.findUnique({ where: { id: data.vehicleId } }),
      tx.driver.findUnique({ where: { id: data.driverId } }),
    ]);
    if (!vehicle || vehicle.status !== 'AVAILABLE') throw fail('Select an available vehicle.');
    if (!driver || driver.status !== 'AVAILABLE' || driver.licenseExpiry < new Date()) throw fail('Select an available driver with a valid license.');
    if (Number(data.cargoWeight) > Number(vehicle.maxLoadCapacity)) throw fail('Cargo weight exceeds vehicle load capacity.');
    return tx.trip.create({ data: { ...data, startOdometer: vehicle.currentOdometer }, include: { vehicle: true, driver: true } });
  });
}
export async function dispatchTrip(id) {
  return prisma.$transaction(async (tx) => {
    const trip = await tx.trip.findUnique({ where: { id }, include: { vehicle: true, driver: true } });
    if (!trip) throw fail('Trip not found.', 404);
    if (trip.status !== 'DRAFT') throw fail('Only draft trips can be dispatched.');
    if (['RETIRED', 'IN_SHOP', 'ON_TRIP'].includes(trip.vehicle.status)) throw fail('This vehicle is unavailable for dispatch.');
    if (trip.driver.status === 'SUSPENDED') throw fail('Suspended drivers cannot be dispatched.');
    if (trip.driver.status === 'ON_TRIP') throw fail('This driver is already on a trip.');
    if (trip.driver.licenseExpiry < new Date()) throw fail('Drivers with expired licenses cannot be dispatched.');
    if (trip.cargoWeight.gt(trip.vehicle.maxLoadCapacity)) throw fail('Cargo weight exceeds vehicle load capacity.');
    await tx.vehicle.update({ where: { id: trip.vehicleId }, data: { status: 'ON_TRIP' } });
    await tx.driver.update({ where: { id: trip.driverId }, data: { status: 'ON_TRIP' } });
    return tx.trip.update({ where: { id }, data: { status: 'DISPATCHED', dispatchedAt: new Date() }, include: { vehicle: true, driver: true } });
  });
}
export async function finishTrip(id, cancelled = false, finalOdometer) {
  return prisma.$transaction(async (tx) => {
    const trip = await tx.trip.findUnique({ where: { id } });
    if (!trip) throw fail('Trip not found.', 404);
    if (trip.status !== 'DISPATCHED') throw fail('Only dispatched trips can be completed or cancelled.');
    if (!cancelled && (finalOdometer === undefined || Number(finalOdometer) < Number(trip.startOdometer ?? 0))) throw fail('Final odometer must not be lower than the trip start odometer.');
    await tx.vehicle.update({ where: { id: trip.vehicleId }, data: cancelled ? { status: 'AVAILABLE' } : { status: 'AVAILABLE', currentOdometer: finalOdometer } });
    await tx.driver.update({ where: { id: trip.driverId }, data: { status: 'AVAILABLE' } });
    return tx.trip.update({ where: { id }, data: { status: cancelled ? 'CANCELLED' : 'COMPLETED', completedAt: cancelled ? undefined : new Date(), finalOdometer: cancelled ? undefined : finalOdometer }, include: { vehicle: true, driver: true } });
  });
}

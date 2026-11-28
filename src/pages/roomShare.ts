export function splitRoomCost(food: number, delivery: number, people: number) {
  const foodPerPerson = Math.floor(food / people)
  const deliveryPerPerson = Math.floor(delivery / people)
  return {
    foodPerPerson,
    deliveryPerPerson,
    perPerson: foodPerPerson + deliveryPerPerson,
    coveredByTongtong: (food % people) + (delivery % people),
  }
}

// The room is represented only by a two-dimensional array: 0 = available, 1 = occupied.
export type SeatMatrix = number[][];
export type SeatPosition = [row: number, column: number];
export type AdjacentSeatPair = [SeatPosition, SeatPosition];

const ROW_COUNT = 8;
const SEATS_PER_ROW = 10;

/** Creates an empty seating matrix for the cinema. */
export function initializeSeating(): SeatMatrix {
  const seats: SeatMatrix = [];

  for (let row = 0; row < ROW_COUNT; row += 1) {
    const seatRow: number[] = [];
    for (let column = 0; column < SEATS_PER_ROW; column += 1) {
      seatRow.push(0);
    }
    seats.push(seatRow);
  }

  return seats;
}

/** Prints the seating plan using customer-friendly, one-based row and seat numbers. */
export function displaySeating(seats: SeatMatrix): void {
  const seatLabels: string[] = [];
  for (let column = 1; column <= SEATS_PER_ROW; column += 1) {
    seatLabels.push(String(column).padStart(2, " "));
  }

  console.log(`     ${seatLabels.join(" ")}`);
  console.log("     ------------------------------");

  for (let row = 0; row < seats.length; row += 1) {
    const seatStates: string[] = [];
    for (let column = 0; column < seats[row].length; column += 1) {
      seatStates.push(seats[row][column] === 1 ? "X" : "L");
    }
    console.log(`${String(row + 1).padStart(2, " ")} |  ${seatStates.join("  ")}`);
  }

  console.log("L = available   X = occupied\n");
}

/** Reserves a seat using one-based row and seat numbers and returns a status message. */
export function reserveSeat(seats: SeatMatrix, rowNumber: number, seatNumber: number): string {
  if (
    !Number.isInteger(rowNumber) ||
    !Number.isInteger(seatNumber) ||
    rowNumber < 1 ||
    rowNumber > seats.length ||
    seatNumber < 1 ||
    seatNumber > (seats[rowNumber - 1]?.length ?? 0)
  ) {
    return `Invalid seat: row ${rowNumber}, seat ${seatNumber}. Choose a row from 1-${seats.length} and a seat from 1-${SEATS_PER_ROW}.`;
  }

  if (seats[rowNumber - 1][seatNumber - 1] === 1) {
    return `Seat ${seatNumber} in row ${rowNumber} is already occupied.`;
  }

  seats[rowNumber - 1][seatNumber - 1] = 1;
  return `Reservation confirmed: seat ${seatNumber} in row ${rowNumber}.`;
}

/** Returns [occupied seats, available seats] for the entire room. */
export function countSeats(seats: SeatMatrix): [occupied: number, available: number] {
  let occupied = 0;
  let available = 0;

  for (let row = 0; row < seats.length; row += 1) {
    for (let column = 0; column < seats[row].length; column += 1) {
      if (seats[row][column] === 1) {
        occupied += 1;
      } else {
        available += 1;
      }
    }
  }

  return [occupied, available];
}

/** Finds the first horizontal pair of available seats, returning one-based positions. */
export function findAdjacentAvailableSeats(seats: SeatMatrix): AdjacentSeatPair | null {
  for (let row = 0; row < seats.length; row += 1) {
    for (let column = 0; column < seats[row].length - 1; column += 1) {
      if (seats[row][column] === 0 && seats[row][column + 1] === 0) {
        return [
          [row + 1, column + 1],
          [row + 1, column + 2],
        ];
      }
    }
  }

  return null;
}

/** Runs the requested sample situations so the program can be tested from the console. */
function runDemonstrations(): void {
  console.log("=== Empty room ===");
  const emptyRoom = initializeSeating();
  displaySeating(emptyRoom);
  const [emptyOccupied, emptyAvailable] = countSeats(emptyRoom);
  console.log(`Occupied: ${emptyOccupied} | Available: ${emptyAvailable}`);
  console.log(`Adjacent pair: ${JSON.stringify(findAdjacentAvailableSeats(emptyRoom))}\n`);

  console.log("=== Partially filled room ===");
  const partialRoom = initializeSeating();
  console.log(reserveSeat(partialRoom, 1, 1));
  console.log(reserveSeat(partialRoom, 1, 2));
  console.log(reserveSeat(partialRoom, 4, 6));
  console.log(reserveSeat(partialRoom, 1, 1));
  displaySeating(partialRoom);
  const [partialOccupied, partialAvailable] = countSeats(partialRoom);
  console.log(`Occupied: ${partialOccupied} | Available: ${partialAvailable}`);
  const partialPair = findAdjacentAvailableSeats(partialRoom);
  console.log(
    partialPair
      ? `First adjacent pair: row ${partialPair[0][0]}, seats ${partialPair[0][1]}-${partialPair[1][1]}.\n`
      : "No adjacent available seats.\n",
  );

  console.log("=== Nearly full room (scattered single seats) ===");
  const nearlyFullRoom = initializeSeating();
  for (let row = 0; row < nearlyFullRoom.length; row += 1) {
    for (let column = 0; column < nearlyFullRoom[row].length; column += 1) {
      nearlyFullRoom[row][column] = 1;
    }
  }
  // Leave one isolated available seat in each row, so no adjacent pair exists.
  for (let row = 0; row < nearlyFullRoom.length; row += 1) {
    nearlyFullRoom[row][row % 2 === 0 ? 1 : 8] = 0;
  }
  displaySeating(nearlyFullRoom);
  const [nearlyOccupied, nearlyAvailable] = countSeats(nearlyFullRoom);
  console.log(`Occupied: ${nearlyOccupied} | Available: ${nearlyAvailable}`);
  console.log(`Adjacent pair: ${findAdjacentAvailableSeats(nearlyFullRoom) ?? "none found"}\n`);

  console.log("=== Full room ===");
  const fullRoom = initializeSeating();
  for (let row = 0; row < fullRoom.length; row += 1) {
    for (let column = 0; column < fullRoom[row].length; column += 1) {
      fullRoom[row][column] = 1;
    }
  }
  displaySeating(fullRoom);
  const [fullOccupied, fullAvailable] = countSeats(fullRoom);
  console.log(`Occupied: ${fullOccupied} | Available: ${fullAvailable}`);
  console.log(`Adjacent pair: ${findAdjacentAvailableSeats(fullRoom) ?? "none found"}`);
}

runDemonstrations();

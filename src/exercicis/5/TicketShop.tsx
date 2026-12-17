import { useActionState, type JSX } from "react";
import type { Concert, TicketState } from "./types";

const CONCERTS: Concert[] = [
  { name: "Rosalía", price: 60 },
  { name: "Txarango", price: 25 },
  { name: "Manel", price: 30 },
];

const INITIAL_STATE: TicketState = {
  quantities: {},
  total: 0,
  lastMessage: "",
};

function updateTickets(
  previousState: TicketState,
  formData: FormData,
): TicketState {
  const concertName = String(formData.get("concert"));
  const price = Number(formData.get("price"));
  const pressedButton = formData.get("button");
  console.log(concertName, price, pressedButton);

  // TODO:
  // - "add": +1 to quantities[concertName], add price to total, message "Afegida 1 entrada per a X"
  // - "remove": if quantity is 0, keep the state but set message "No en tens cap de X"
  //             otherwise -1 and subtract price
  // Build new objects with spreads, don't mutate previousState.

  const currentQuantity = previousState.quantities[concertName] ?? 0;

  if (pressedButton === "add") {
    return {
      quantities: {
        ...previousState.quantities,
        [concertName]: currentQuantity + 1,
      },
      total: previousState.total + price,
      lastMessage: `Afegida 1 entrada per a ${concertName}`,
    };
  } else {
    return {
      quantities: {
        ...previousState.quantities,
        [concertName]: Math.max(currentQuantity - 1, 0),
      },
      total: Math.max(previousState.total - price, 0),
      lastMessage: `Remoguda 1 entrada per a ${concertName}`,
    };
  }
}

export default function TicketShop() {
  const [tickets, formAction] = useActionState(updateTickets, INITIAL_STATE);

  const concertForms: JSX.Element[] = [];
  for (const concert of CONCERTS) {
    concertForms.push(
      <form key={concert.name} action={formAction}>
        <input type="hidden" name="concert" value={concert.name} />
        <input type="hidden" name="price" value={concert.price} />
        {concert.name} ({concert.price} €){" "}
        <button name="button" value="add">
          +1
        </button>
        <button name="button" value="remove">
          -1
        </button>
      </form>,
    );
  }

  // TODO: build a list showing each concert's quantity (tickets.quantities[name] ?? 0)
  function renderConcertQuantities() {
    const concertQuantities: JSX.Element[] = [];
    for (const concert of CONCERTS) {
      concertQuantities.push(
        <p>
          {concert.name} quantity: {tickets.quantities[concert.name] ?? 0}
        </p>,
      );
    }
    return concertQuantities;
  }

  return (
    <>
      {concertForms}
      <p>Total: {tickets.total} €</p>
      <p>{tickets.lastMessage}</p>
      {renderConcertQuantities()}
    </>
  );
}

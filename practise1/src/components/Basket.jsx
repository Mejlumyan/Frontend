import BasketItem from "./BasketItem"

export default function Basket({ basket, increase, decrease, remove }) {
  return (
    <div>
      <h3>Basket</h3>

      <table>
        <thead>
          <tr>
            <th>title</th>
            <th>price</th>
            <th>quantity</th>
            <th>subtotal</th>
            <th>actions</th>
          </tr>
        </thead>

        <tbody>
          {basket.map((item) => (
            <BasketItem
              key={item.id}
              item={item}
              increase={increase}
              decrease={decrease}
              remove={remove}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

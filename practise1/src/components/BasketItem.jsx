export default function BasketItem({ item, increase, decrease, remove }) {
  return (
    <tr>
      <td>{item.title}</td>
      <td>{item.price}</td>
      <td>{item.quantity}</td>
      <td>${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button onClick={() => increase(item.id)}>+</button>
        <button onClick={() => decrease(item.id)}>-</button>
        <button onClick={() => remove(item.id)}>x</button>
      </td>
    </tr>
  )
}

import { useState, useEffect } from 'react'

function ListItems() {
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  const addItem = () => {
    if (inputValue.trim() === '') return
    setItems([...items, inputValue])
    setInputValue('')
  }

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log('Компонент ListItems обновлен')
  }, []) // <-- намеренная ошибка была здесь

  return (
    <div>
      <h2>Список элементов</h2>
      <input
        type="text"
        placeholder="Введите элемент..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addItem}>Добавить</button>

      <ul>
        {items.map((el, index) => (
          <li key={index}>{el}</li>
        ))}
      </ul>
    </div>
  )
}

export default ListItems

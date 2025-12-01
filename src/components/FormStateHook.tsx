import React, { useState } from 'react'

const FormStateHook = () => {
    const [person, setPerson] = useState({
        name: '',
        age: ""
    })

    const handleSubmit = () => {
        event?.preventDefault()
        console.log(person)
    }
  return (
    <div>
      <form className='flex flex-col w-[25%]' onSubmit={handleSubmit} action="">
        <label htmlFor="Name">Name</label>
        <input onChange={(e) => setPerson({...person, name: e.target.value})} value={person.name} className='bg-amber-100 border-2' type="text" />
        <label htmlFor="Age">Age</label>
        <input onChange={(e) => setPerson({...person, age: e.target.value})} value={person.age} className='bg-amber-100 border-2' type="number" />
        <button className='bg-amber-400 w-20 self-center mt-4'>Submit</button>
      </form>
    </div>
  )
}

export default FormStateHook

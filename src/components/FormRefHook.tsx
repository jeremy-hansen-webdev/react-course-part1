import React, { FormEvent, useRef } from 'react'

const Form = () => {
  const nameRef = useRef<HTMLInputElement>(null)
  const ageRef = useRef<HTMLInputElement>(null)
  const person = { name: '', age: 0}

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if(nameRef.current !==null){
      person.name = nameRef.current.value
    }
    if(ageRef.current !==null) {
      person.age = parseInt(ageRef.current.value)
    }
    console.log(person)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className='flex flex-col w-[40%] p-10'>
        <label htmlFor="name">Name</label>
        <input ref={nameRef} className='border-2' type="text" />
      </div>
      <div className='flex flex-col w-[40%] p-10'>
        <label htmlFor="name">Age</label>
        <input ref={ageRef} id="age" className='border-2' type="number" />
      </div>
      <button className='bg-amber-400 p-2 cursor-pointer rounded-sm' type='submit'>Submit</button>
    </form>
  )
}

export default Form

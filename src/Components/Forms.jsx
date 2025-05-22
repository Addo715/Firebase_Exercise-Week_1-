import React, { useState } from 'react'

const Forms = () => {
    const [name, setName] = useState('') 
    const [email, setEmail] = useState('') 
    const [password, setPassword] = useState('') 

  return (
     <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-200 flex items-center justify-center p-6">
      <form className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl space-y-6 transition-all duration-300">
        <h2 className="text-3xl font-semibold text-slate-800 text-center">Sign Up</h2>
        <div>
          <label className="block text-sm font-medium text-slate-600">Name</label>
          <input
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-green-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600">Email</label>
          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-green-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600">Password</label>
          <input
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-green-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
          />
        </div>
      
        <button
          type="submit"
          className="w-full bg-green-500 text-white font-medium py-3 rounded-xl hover:bg-green-700 shadow-md transition"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Forms

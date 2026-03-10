import React from 'react'

const Profile = () => {
  return (
    <div className="bg-[#040714] min-h-screen text-white p-10">

      <div className="flex items-center gap-5">

        <img
          src="https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png"
          className="w-[80px] rounded-full"
        />

        <div>
          <h2 className="text-xl">Guest User</h2>
          <p className="text-gray-400">guest@email.com</p>
        </div>

      </div>

      <div className="mt-10 space-y-4">

        <button className="bg-gray-800 p-3 w-[200px] rounded">
          Watchlist
        </button>

        <button className="bg-gray-800 mx-4 p-3 w-[200px] rounded">
          Settings
        </button>

        <button className="bg-red-600 p-3 w-[200px] rounded">
          Logout
        </button>

      </div>

    </div>
  )
}

export default Profile
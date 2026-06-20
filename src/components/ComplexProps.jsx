import React from 'react'


function UserProfilCard({user,theme,actions}){
return(
  <div className={`p-4 rounded-lg text-white ${theme === 'light' ? 'bg-gray-300 text-gray-800' : theme === 'dark' ? 'bg-gray-800 text-white' : `bg-${theme}-500 text-white`}`}>
    <h3 className='text-lg font-bold mb-2'>{user.name}</h3>
    <p className='mb-1'><strong>Email:</strong> {user.email}</p>
    <p className='mb-1'><strong>Role:</strong> {user.role}</p>

 {actions.canEdit && <button className='px-3 py-1 bg-blue-600 text-white rounded-lg mr-2 hover:bg-blue-700'>Edit</button>}
 {actions.canDelete && <button className='px-3 py-1 bg-red-600 text-white rounded-lg mr-2 hover:bg-red-700'>Delete</button>}

  </div>
)
}


function ComplexProps() {
  const userCards = [
  {
    user: {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "Frontend Developer",
    },
    theme: "light",
    actions: {
      canEdit: true,
      canDelete: false,
    },
  },
  {
    user: {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      role: "Backend Developer",
    },
    theme: "dark",
    actions: {
      canEdit: true,
      canDelete: true,
    },
  },
  {
    user: {
      id: 3,
      name: "Charlie Brown",
      email: "charlie@example.com",
      role: "UI/UX Designer",
    },
    theme: "blue",
    actions: {
      canEdit: false,
      canDelete: false,
    },
  },
  {
    user: {
      id: 4,
      name: "Diana Wilson",
      email: "diana@example.com",
      role: "Project Manager",
    },
    theme: "green",
    actions: {
      canEdit: true,
      canDelete: false,
    },
  },
  {
    user: {
      id: 5,
      name: "Ethan Davis",
      email: "ethan@example.com",
      role: "QA Engineer",
    },
    theme: "purple",
    actions: {
      canEdit: false,
      canDelete: true,
    },
  },
];
  return (<>
    <div className='text-2xl font-bold mb-4 text-white flex justify-center '>ComplexProps</div>
    <div className='bg-gray-700 p-6 rounded-lg text-white mx-auto max-w-2xl space-y-4'>
      {userCards.map(({user, theme, actions}, index) => (
        <UserProfilCard key={index} user={user} theme={theme} actions={actions} />
      ))}
    </div>
</>
  )
}

export default ComplexProps
import './App.css'
import BasicProps from './components/BasicProps.jsx'
import ChildrenProps from './components/ChildrenProps.jsx'
import ComplexProps from './components/ComplexProps.jsx'
import RefProp from './components/RefProp.jsx'
import ThemeToggler from './components/ThemeToggler.jsx'

function Navigation() {
  const isDark = true

  const sections = [
    {id:'basic',label:'Basic Props',icon:"B",},
    {id:'children',label:'Children Props',icon:"C",},
    {id:'complex',label:'Complex Props',icon:"C",},
    {id:'ref',label:'Ref Prop',icon:"R",},
    {id:'theme',label:'Theme Toggler',icon:"T",},

  ]

  return (
    <nav className={'sticky top-0 z-50 '}>
      <div>
        <div className={'flex items-center justify-between px-6 py-4 bg-gray-900 text-white'}>
          {sections.map((section) => (
            <button className={'px-4 py-2 rounded-lg font-medium bg-blue-600 text-white mr-3 mt-2 hover:bg-blue-700 cursor-pointer'} key={section.id}>
              <span className={'mr-2'}>
                {section.icon}
              </span>
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

function AppContent() {
  return (
    <div className='min-h-screen bg-gray-800'>
      <Navigation />  
      <div className='container mx-auto px-4 py-8'>
        <header className='mb-8 text-center text-white'>
          <h1 className='text-3xl font-bold capitalize'>react props explaind</h1>
          <p className='text-lg'>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste doloremque vel eius.
          </p>
        </header>
        <div className='space-y-8'>
           <div id='basic' className='scroll-mt-200'>
            <BasicProps />
           </div>
            <div id='children' className='scroll-mt-200'>
            <ChildrenProps />
            </div>
              <div id='complex' className='scroll-mt-200'>
            <ComplexProps />
            </div>
              <div id='ref' className='scroll-mt-200'>
            <RefProp />
            </div>
              <div id='theme' className='scroll-mt-200'>
            <ThemeToggler />
            </div>
        </div>
        </div>
    </div>
  )
}


export default function App() {
  return (
    <div>
      <AppContent />

    </div>
  )
}

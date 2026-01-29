

const menuListes = [  
  {title: 'Home', link: '#'},
  {title: 'About', link: '#'},
  {title: 'Services', link: '#'},
  {title: 'Blog', link: '#'},
  // {title: 'Contact', link: '#'}
];

function App() {

  return (
    
     <>
     <ul className="text-red-950 text-center flex gap-6 p-5">
       {menuListes.map((item, index) => (
         <li key={index}><a href={item.link}>{item.title}</a></li>
       ))}
    </ul>
    </>
  )
}

export default App

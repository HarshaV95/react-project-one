import './Nav.css'
import {Link} from 'react-router-dom'  

function Nav(){ 

    return(
       <>
            
            <nav className="myNav">
                <p>Italian Kitchen</p>

                <ul>
                    <li> <Link to="/home" className='link'>Home</Link> </li>  
                    <li><Link to="/menu" className='link'>Menu</Link></li>
                    <li><Link to="/contact" className='link'>Contact</Link></li>
                    <li><Link to="/about" className='link'>About</Link></li>
                  
                </ul>

            </nav>
          


       </>
    )

}

export default Nav
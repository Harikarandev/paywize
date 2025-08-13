import { Link } from 'react-router-dom';    
import { useState } from 'react';
export const Home = () => {

    const style = {
        li:{
            padding:'10px',
            border:'2px solid black',
            borderRadius:'10px',
            boxShadow:'0px 0px 0.1pc 0px black',
     


        
    }}

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <h1>Home</h1>
            <ul style={{listStyle:'none', display:'flex',flexDirection:'column',gap:'10px', padding:'10px'}}>
                <li style={style.li}><Link style={{textDecoration: 'none'}} to="/posts">2.Custom Debounce & Throttle with Hooks ,3. Build a Trie-Based AutoSuggest Component</Link></li>
                <li style={style.li}><Link style={{textDecoration: 'none'}} to="/photos">4.Design a Virtual Scroll List Component</Link></li>
            
                <li onClick={() => setIsOpen(!isOpen)} style={{cursor: 'pointer'}}  >
                        5. Deeply Nested Comment Thread
                                    {isOpen && <p style={{color: 'green',fontSize: '12px'}}>
                                    For a deeply nested comment thread, the key is to avoid re-rendering the entire comment tree where only a the child part or child's child comment changes
            we can use recursive components of the parent comment so that the child comments are rendered
            any way that the parent comment is rendered, the child comments are rendered we can use useMemo to memoize the child comments
            and when any comment is updated, the particular comments are updated
            we can use useMemo to memoize the child comments
            and when any comment is updated, the particular comments are updated

                                    </p>}
                   
                    </li>
                    <li onClick={() => setIsOpen(!isOpen)} style={{cursor: 'pointer'}}>
                    6. Why is useMemo Failing Here?
                        {isOpen && <p style={{color: 'green',fontSize: '12px'}}>
                            The issue in the dependency array is  [data.id] access only the id field, so if there is any changes happend in the object with other fields does reflect
                            <br />
                            Using [data] in the dependency array works for recopmputing 
                            <br />
                            For performance, we can memoize the function and use it in the dependency array
                        </p>}
                    </li>
                    <li style={style.li}><Link style={{textDecoration: 'none'}} to="/scheduler">9.Scheduler</Link></li>
                    <li style={style.li}><Link style={{textDecoration: 'none'}} to="/kanban">10.Kanban</Link></li>
            </ul>
        </div>
    )
}
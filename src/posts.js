import { useEffect, useState } from "react";
import { useDebounce } from "./debounce";

export const Posts = () => {

    const [posts, setPosts] = useState([]);
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [search, setSearch] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [suggestionMode, setSuggestionMode] = useState(false);

    const handleChange = (e) => {
        setSearch(e.target.value);
        setSuggestionMode(true);
    }

    const debouncedSearch = useDebounce(search, 1000);

    const handleSelect = (title) => {
        setSearch(title);
        setSuggestionMode(false);
    };

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => setPosts(data))
            .catch(error => console.log(error));
    }, []);

    //with debounce
    useEffect(() => {   
        console.log(debouncedSearch)
        if(debouncedSearch.length > 0){
            const filteredPosts = posts.filter(post => post.title.toLowerCase().includes(debouncedSearch.toLowerCase()))
            setFilteredPosts(filteredPosts)
        }else{
            setFilteredPosts(posts)
        }
    }, [debouncedSearch, posts]);

return(
<div>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', position: 'relative',padding:'10px'}}>
    <input type="text" name="search" onChange={handleChange} value={search} style={{width: '100%', maxWidth: '300px', height: '30px', padding: '10px', borderRadius: '5px', border: '1px solid #eee'}}/>
   {suggestionMode && search.length > 0 && posts.length > 0 && <ul style={{position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '300px', maxHeight: '200px', borderRadius: '5px',border: '1px solid #eee', backgroundColor: 'white',overflowY: 'auto', listStyle: 'none', padding: '0', margin: '0',textAlign:'center'}}>
    {filteredPosts.length > 0 ? (
                        filteredPosts.map(post => (
                            <li
                                key={post.id} 
                                onClick={() => handleSelect(post.title)}
                                style={{
                                    padding: "8px",
                                    cursor: "pointer",
                                    borderBottom: "1px solid #eee"
                                }}
                                onMouseDown={(e) => e.preventDefault()} // avoid blur before click
                            >
                                {post.title}
                            </li>
                        ))
                    ) : (
                        <li style={{ padding: "8px" }}>No matches found</li>
                    )}
    </ul>}     
    </div>
    <ul>
        {posts.map(post => (
            <li key={post.id}>{post.title}</li>
        ))}
    </ul>
   
        </div>
)

}


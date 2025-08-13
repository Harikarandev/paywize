import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './home';
import { Posts } from './posts';
import { Photos } from './photos';
import { Scheduler } from './scheduler';
import { Kanban } from './kanban';
// import { InfiniteScroll } from './infiniteScroll';
export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/posts" element={<Posts />} />
                <Route path="/photos" element={<Photos />} />
                <Route path="/scheduler" element={<Scheduler />} />
                <Route path="/kanban" element={<Kanban />} />
                {/* <Route path="/infinite-scroll" element={<InfiniteScroll />} /> */}
            </Routes>
        </BrowserRouter>
    )
}
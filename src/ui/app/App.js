
import './App.css';
import Get from '../../api/Get';
import Post from '../../api/Post';
import { BrowserRouter, Route, Routes} from 'react-router-dom';


export default function app() {
  return (
    <div className='App'>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Post/>}></Route>
        <Route path="/Get" element={<Get/>}></Route>
      </Routes>
      </BrowserRouter>
   

    </div>
  )
}
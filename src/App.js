import React, {useState, useMemo, createRef} from 'react';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import PostFilter from './components/PostFilter';
import MyModal from './components/UI/mymodal/MyModal';
import MyButton from './components/UI/button/MyButton';




function App() {
  const [posts, setPosts] = useState(
    [ {id: 1, title: 'Javascript', body:'fdfgs', nodeRef: createRef(null)},
    {id: 2, title: 'Ninjascript 2', body:'fdgsdg', nodeRef: createRef(null)},
    {id: 3, title: 'Timsa 3', body:'языfdggвания', nodeRef: createRef(null)},
    {id: 4, title: 'ururk 4', body:'яfddaaаммирования', nodeRef: createRef(null)}
    ]);

  const [filter, setFilter] = useState({sort: '', query: ''})
  const [modal, setModal] = useState(false)

  const sortedPosts = useMemo(() => {
    console.log('gg')
    if(filter.sort){
      return ([...posts].sort((a, b) => a[filter.sort].localeCompare(b[filter.sort])))
    }
    return posts;}, [filter.sort, posts])

  const sortedAndSearcherPosts = useMemo(() => {
    return sortedPosts.filter(post => post.title.toLowerCase().includes(filter.query))
  }, [filter.query, sortedPosts])

  const createPost = (newPost) => {
    setPosts([...posts, newPost])
    setModal(false)
  }

  const removePost = (post) => {
    setPosts(posts.filter(p => p.id !== post.id))
  }

  return (
    <div className="App">
      <MyButton style = {{marginTop: 30}} onClick = {() => setModal(true)}>
        Создать пользователя
      </MyButton> 
      <MyModal visible = {modal} setVisible={setModal}>
        <PostForm create = {createPost}/>
      </MyModal>
      <hr style={{margin: '15px 0'}}/>
      <PostFilter 
        filter = {filter} 
        setFilter = {setFilter}
      />
      <PostList remove = {removePost} posts = {sortedAndSearcherPosts} title={'Список постов 1'}/>
    </div>
  );
}

export default App;

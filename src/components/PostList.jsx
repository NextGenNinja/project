import React from "react";
import PostItem from "./Postitem";
import {TransitionGroup, CSSTransition} from 'react-transition-group'
import './styles/App.css'




const PostList = ({posts, title, remove}) => {

    if(!posts.length){
        return (<h1 style={{textAlign: 'center'}}>
                    Посты не найдены!
                </h1>)
    }


    return (
        <div>
            <h1 style = {{textAlign: 'center'}}>
                {title}
            </h1>
            <TransitionGroup>
                {posts.map((post, index, nodeRef) => 
                <CSSTransition key={post.id} nodeRef={nodeRef} timeout={10000} classNameы="post">
                    <PostItem remove = {remove} number = {index + 1} post={post}/>
                </CSSTransition>)}
            </TransitionGroup>
        </div>
    )
}

export default PostList
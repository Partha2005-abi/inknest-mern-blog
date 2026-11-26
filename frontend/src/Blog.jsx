import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getPosts } from './api/posts.js'
import { CreatePost } from './components/CreatePost.jsx'
import { Footer } from './components/Footer.jsx'
import { Hero } from './components/Hero.jsx'
import { Navbar } from './components/Navbar.jsx'
import { PostFilter } from './components/PostFilter.jsx'
import { PostList } from './components/PostList.jsx'
import { PostSorting } from './components/PostSorting.jsx'
import { WhySection } from './components/WhySection.jsx'
export function Blog() { const [author,setAuthor]=useState(''); const [sortBy,setSortBy]=useState('createdAt'); const [sortOrder,setSortOrder]=useState('descending'); const postsQuery=useQuery({queryKey:['posts',{author,sortBy,sortOrder}],queryFn:()=>getPosts({author,sortBy,sortOrder}),placeholderData:keepPreviousData}); return <><Navbar /><main><Hero /><WhySection /><section className="section" id="posts"><div className="section-head"><h2>Explore posts</h2><p>Browse the latest writing from the InkNest community.</p></div><div className="toolbar"><PostFilter field="author" value={author} onChange={setAuthor}/><PostSorting fields={['createdAt','updatedAt']} value={sortBy} onChange={setSortBy} orderValue={sortOrder} onOrderChange={setSortOrder}/></div>{postsQuery.isPending&&<p className="message info">Loading posts...</p>}{postsQuery.isError&&<p className="message error">Could not load posts: {postsQuery.error.message}</p>}{postsQuery.isSuccess&&<PostList posts={postsQuery.data} isFiltered={author.trim()!==''}/>}</section><section className="section" id="create-post"><div className="create-card"><div className="section-head left"><h2>Create a post</h2><p>Add a title, your name, and your story. It will appear in the posts list right away.</p></div><CreatePost /></div></section></main><Footer /></> }
export default Blog

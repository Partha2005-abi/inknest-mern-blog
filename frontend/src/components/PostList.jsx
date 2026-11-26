import PropTypes from 'prop-types'
import { Post } from './Post.jsx'
export function PostList({posts=[],isFiltered=false}) { if(posts.length===0)return <div className="empty-state"><h3>{isFiltered?'No matching posts':'No posts yet'}</h3><p>{isFiltered?'Try a different author name or clear the filter.':'Be the first to share something. Use the Create Post form to get started.'}</p></div>; return <div className="post-grid">{posts.map((post)=><Post {...post} key={post._id}/>)}</div> }
PostList.propTypes={posts:PropTypes.arrayOf(PropTypes.shape({_id:PropTypes.string})).isRequired,isFiltered:PropTypes.bool}

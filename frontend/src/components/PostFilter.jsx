import PropTypes from 'prop-types'
export function PostFilter({field,value,onChange}) { const id=`filter-${field}`; return <div className="field"><label htmlFor={id}>Filter by {field}</label><input id={id} type="search" value={value} placeholder={`Type an ${field} name`} onChange={(event)=>onChange(event.target.value)}/></div> }
PostFilter.propTypes={field:PropTypes.string.isRequired,value:PropTypes.string.isRequired,onChange:PropTypes.func.isRequired}

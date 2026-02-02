import {useState} from 'react';
import Article from './Article.jsx'
const List = (props) => {
    const table = props.data;
    return (
        <div className="blog-grid">
            {table.map((object, i) =><article className="card" key = {i}><Article object = {object}/></article>)}
            </div>
    );
};

export default List;

const Post = (props) => {
    
    return (
        <article className="article-detail">
                <span className="category">{props.object.category}</span>
                <h2>{props.object.title}</h2>
                <p className="date">{props.object.date}</p>
                <hr/>
                <p>
                    {props.object.content}
                </p>
                <p>
                    La règle d'or : si un pixel ne sert pas l'image, il l'encombre. Chaque point doit être placé avec intention.
                </p>
        </article>   
    );
    
    
};

export default Post;
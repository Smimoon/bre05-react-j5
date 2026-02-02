const Article = (props) => {
    return(
        <>
            <span className="category">{props.object.category}</span>
            <h3>{props.object.title}</h3>
            <p className="date">{props.object.date}</p>
            <p>{props.object.excerpt}</p>
            <a href="article.html" className="btn">Lire la suite →</a>
        </>
    )
}

export default Article
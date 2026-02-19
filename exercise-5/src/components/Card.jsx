function Card({props}) {
  return (
        <li key={props.id}>
            <div>
                <img src={props.image?.src} alt={props.image?.alt} />
                <h2>Name: {props.name}</h2>
                <h3>Species | Age: {props.species} {props.age}{"years"}</h3>
                <p>Food: {props.food}</p>
            </div>
        </li>
  )
}

export default Card

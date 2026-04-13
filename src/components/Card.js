// reuseable props logic//
//card.js the tool
function Card({title, value}) {
  return (
    <div className="card">
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}

export default Card;

//for example mujhy agr card ka color change krna ho tou har page py jaaky mehnat nhi krni pregi, blky card.js ki file mien chane krky sarey card ka color change krdungi
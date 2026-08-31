const Notification = ({text}) => {
  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  }

  if(!text){
    return null
  }

  return (
    <div style={style} data-testid="notification">
      {text}
    </div>
  )
}

export default Notification

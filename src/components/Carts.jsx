const Carts = ({ users }) => {
  return (
    <div>
      {users.map((item) => (
        <p key={item.id} url={item.url}>
          {item.name}
        </p>
      ))}
    </div>
  );
};

export default Carts;

function Profile({ person }) {
  return (
    <div
      style={{
        backgroundColor: "#1f2833",
        padding: "25px",
        borderRadius: "15px",
        textAlign: "center",
        width: "320px",
        maxWidth: "90%",
        boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
        transition: "transform 0.3s",
        marginTop: "20px",
      }}
    >
      <img
        src={person.imgSrc}
        alt={person.fullName}
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          marginBottom: "15px",
          border: "3px solid #1139ffff",
          objectFit: "cover",
        }}
      />
      <h2
        style={{ color: "#316ecfff", marginBottom: "10px", fontSize: "1.8rem" }}
      >
        {person.fullName}
      </h2>
      <p style={{ fontSize: "1rem", color: "#c5c6c7", marginBottom: "8px" }}>
        {person.bio}
      </p>
      <p style={{ fontWeight: "bold", color: "#66fcf1" }}>
        {person.profession}
      </p>
    </div>
  );
}

export default Profile;

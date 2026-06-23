import Styles from "./Layout.module.css";

function layout({ children }) {
  return (
    <>
      <header className={Styles.header}>
        <h1>Book App</h1>
        <p>
          <a href="https://botostart.ir">Botostart</a> | Reacr.js Full Course
        </p>
      </header>
      {children}
      <footer className={Styles.footer}>
        <p>Developed by Farid with ❤️</p>
      </footer>
    </>
  );
}

export default layout;

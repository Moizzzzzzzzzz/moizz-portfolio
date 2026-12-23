import { Sentences } from "@/components/ui/Sentences";
import { production } from "@/content/home";
import styles from "./Production.module.css";

export function Production() {
  return (
    <section id="production" className="page section">
      <h2 className={`title ${styles.title}`}>
        <Sentences text={production.headline} />
      </h2>
      <div className={styles.columns}>
        <p className="lead">{production.intro}</p>
        <table className={styles.agents}>
          <thead>
            <tr>
              <th scope="col">Agent</th>
              <th scope="col">What it does</th>
              <th scope="col">Channel</th>
            </tr>
          </thead>
          <tbody>
            {production.agents.map(({ name, channels, text }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{text}</td>
                <td>{channels.join(" and ")}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" colSpan={3}>
                {production.more}
              </th>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={styles.columns}>
        <h3 className="heading">What I did</h3>
        <ul className={styles.did}>
          {production.did.map((item) => (
            <li key={item}>{item}.</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

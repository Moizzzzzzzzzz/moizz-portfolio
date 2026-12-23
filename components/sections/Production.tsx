import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { production, type Channel } from "@/content/home";
import styles from "./Production.module.css";

const channelIcon: Record<Channel, IconName> = { Voice: "voice", WhatsApp: "chat", Chat: "chat" };

export function Production() {
  return (
    <Section id="production" tone="soft">
      <div className={styles.intro}>
        <h2>In production right now</h2>
        <p>{production.intro}</p>
      </div>
      <div className={styles.columns}>
        <div className={styles.agents}>
          <div className={styles.grid}>
            {production.agents.map(({ name, channels, text }) => (
              <article key={name} className={styles.card}>
                <div className={styles.cardTop}>
                  <h3>{name}</h3>
                  <ul>
                    {channels.map((channel) => (
                      <Tag key={channel} icon={channelIcon[channel]}>
                        {channel}
                      </Tag>
                    ))}
                  </ul>
                </div>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className={styles.more}>{production.more}</p>
        </div>
        <div className={styles.side}>
          <div>
            <h3>What I did</h3>
            <ul className={styles.did}>
              {production.did.map((item) => (
                <li key={item}>
                  <Icon name="check" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <dl className={styles.results}>
            {production.results.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

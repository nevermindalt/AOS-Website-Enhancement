/** Bloc de page : <section class="dk-sec"> avec son conteneur centré. */
export default function Section({ className = '', id, box = true, children }) {
  return (
    <section className={('dk-sec ' + className).trim()} id={id}>
      {box ? <div className="dk-box">{children}</div> : children}
    </section>
  )
}

export default function Button({ variante = "botao", ...props }) {
  return <button className={variante} {...props} />;
}
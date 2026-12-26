/** Smalltalk no está en react-icons: su símbolo es el globo aerostático. */
export default function SmalltalkIcon({ size = '1em', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a7 7 0 0 1 7 7c0 3.4-2.6 5.6-4.6 8.2H9.6C7.6 14.6 5 12.4 5 9a7 7 0 0 1 7-7Z" />
      <path d="M12 2c-2.4 2-3.4 4.4-3.4 7 0 3 .8 5.6 1.9 8.2M12 2c2.4 2 3.4 4.4 3.4 7 0 3-.8 5.6-1.9 8.2" />
      <path d="M9.8 17.2l.4 2M14.2 17.2l-.4 2M9.8 19.2h4.4V22H9.8Z" />
    </svg>
  )
}

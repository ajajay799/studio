export function Logo() {
  return (
    <div className="rounded-2xl bg-primary p-3 shadow-lg">
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary-foreground"
      >
        <path d="M5 6C5 4.89543 5.89543 4 7 4H17C18.1046 4 19 4.89543 19 6V13C19 15.2091 17.2091 17 15 17H9C6.79086 17 5 15.2091 5 13V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M5 13V18C5 19.1046 5.89543 20 7 20H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 13V18C19 19.1046 18.1046 20 17 20H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

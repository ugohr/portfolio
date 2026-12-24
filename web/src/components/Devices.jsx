export const Laptop = ({ children, ref }) => (
  <div
    className="laptop"
    ref={ref}
    aria-hidden="true"
  >
    <div className="laptop-lid">
      <div className="screen">{children}</div>
    </div>
    <div className="laptop-base" />
  </div>
)

export const Phone = ({ children, ref }) => (
  <div
    className="phone"
    ref={ref}
    aria-hidden="true"
  >
    <div className="screen">{children}</div>
    <div className="phone-island" />
  </div>
)

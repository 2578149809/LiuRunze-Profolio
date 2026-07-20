function GlideReveal({ as: Component = 'div', children, className = '', ...props }) {
  const {
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    threshold,
    delay,
    ...rest
  } = props;

  return (
    <Component className={className} {...rest}>
      {children}
    </Component>
  );
}

export default GlideReveal;

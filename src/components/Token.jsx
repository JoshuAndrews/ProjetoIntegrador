import { useRef } from 'react';
import { tokenStyle } from '../utils/tokenStyle';

export default function Token({ token, used, onPlace }) {
  const ghostRef = useRef(null);

  const handleClick = () => {
    if (!used) onPlace(token.tidx);
  };

  const handleDragStart = (e) => {
    if (used) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('tidx', String(token.tidx));
    e.currentTarget.style.opacity = '0.4';

    const g = document.createElement('div');
    g.className = 'dragging-ghost';
    Object.assign(g.style, tokenStyle(token.type, false));
    g.textContent = token.text;
    document.body.appendChild(g);
    ghostRef.current = g;
    e.dataTransfer.setDragImage(g, 0, 0);
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = '';
    if (ghostRef.current) {
      ghostRef.current.remove();
      ghostRef.current = null;
    }
  };

  return (
    <div
      className={`token ${used ? 'used' : ''}`}
      data-tidx={token.tidx}
      draggable={!used}
      style={tokenStyle(token.type, false)}
      onClick={handleClick}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {token.text}
    </div>
  );
}

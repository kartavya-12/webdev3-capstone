export default function ReactiveAuthMascot({ mood = 'idle', gaze = 0.5, peeking = false }) {
  // mood: 'idle' | 'email' | 'password' | 'error' | 'success'
  const bodyColor =
    mood === 'error' ? '#E63946'
    : mood === 'success' ? '#38B077'
    : mood === 'email' ? '#FF9F1C'
    : mood === 'password' ? '#FF5FA2'
    : '#FF8C42';

  const hornColor =
    mood === 'error' ? '#9E1B24'
    : mood === 'success' ? '#1E7A50'
    : mood === 'password' ? '#C93672'
    : '#D96B18';

  const pupilDx = Math.round((mood === 'email' || peeking ? (gaze - 0.5) * 6 : 0));
  const eyesClosed = mood === 'idle' || (mood === 'password' && !peeking);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '0.25rem',
        animation: mood === 'error' ? 'cartShake 0.45s ease' : undefined
      }}
      aria-hidden="true"
    >
      <svg
        width="124"
        height="78"
        viewBox="0 0 62 39"
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pixel horns */}
        <rect x="8" y="4" width="4" height="4" fill={hornColor} />
        <rect x="10" y="8" width="5" height="5" fill={hornColor} />
        <rect x="50" y="4" width="4" height="4" fill={hornColor} />
        <rect x="47" y="8" width="5" height="5" fill={hornColor} />

        {/* Pixel monster dome body */}
        <rect x="14" y="8" width="34" height="4" fill={bodyColor} />
        <rect x="10" y="12" width="42" height="5" fill={bodyColor} />
        <rect x="7" y="17" width="48" height="20" fill={bodyColor} />
        {/* Crisp pixel outline */}
        <rect x="14" y="6" width="34" height="2" fill="#1E162B" />
        <rect x="10" y="10" width="4" height="2" fill="#1E162B" />
        <rect x="48" y="10" width="4" height="2" fill="#1E162B" />
        <rect x="7" y="12" width="3" height="5" fill="#1E162B" />
        <rect x="52" y="12" width="3" height="5" fill="#1E162B" />
        <rect x="5" y="17" width="2" height="20" fill="#1E162B" />
        <rect x="55" y="17" width="2" height="20" fill="#1E162B" />

        {/* Third crown pixel eye */}
        <rect x="27" y="9" width="8" height="6" fill="#FFF8E7" stroke="#1E162B" strokeWidth="1.5" />
        {eyesClosed ? (
          <rect x="28" y="12" width="6" height="1.5" fill="#1E162B" />
        ) : (
          <rect x={30 + Math.round(pupilDx * 0.4)} y="11" width="2.5" height="2.5" fill={mood === 'error' ? '#9E1B24' : '#174E45'} />
        )}

        {/* Main Left & Right Pixel Eyes */}
        {eyesClosed ? (
          <>
            <rect x="16" y="21" width="9" height="2" fill="#1E162B" />
            <rect x="18" y="23" width="5" height="1.5" fill="#1E162B" />
            <rect x="37" y="21" width="9" height="2" fill="#1E162B" />
            <rect x="39" y="23" width="5" height="1.5" fill="#1E162B" />
          </>
        ) : (
          <>
            <rect x="15" y="17" width="11" height="10" fill="#FFFFFF" stroke="#1E162B" strokeWidth="1.5" />
            <rect x={19 + pupilDx} y="20" width="4" height="4" fill="#1E162B" />
            <rect x={20 + pupilDx} y="20" width="1.5" height="1.5" fill="#FFFFFF" />

            <rect x="36" y="17" width="11" height="10" fill="#FFFFFF" stroke="#1E162B" strokeWidth="1.5" />
            <rect x={40 + pupilDx} y="20" width="4" height="4" fill="#1E162B" />
            <rect x={41 + pupilDx} y="20" width="1.5" height="1.5" fill="#FFFFFF" />
          </>
        )}

        {/* Angry pixel brows on error */}
        {mood === 'error' && (
          <>
            <rect x="14" y="14" width="6" height="2" fill="#1E162B" />
            <rect x="20" y="15.5" width="5" height="2" fill="#1E162B" />
            <rect x="42" y="14" width="6" height="2" fill="#1E162B" />
            <rect x="37" y="15.5" width="5" height="2" fill="#1E162B" />
          </>
        )}

        {/* Pixel mouth */}
        {mood === 'error' ? (
          <>
            <rect x="25" y="30" width="12" height="2" fill="#1E162B" />
            <rect x="23" y="32" width="2" height="2" fill="#1E162B" />
            <rect x="37" y="32" width="2" height="2" fill="#1E162B" />
          </>
        ) : mood === 'success' ? (
          <>
            <rect x="24" y="29" width="14" height="5" fill="#FFFFFF" stroke="#1E162B" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <rect x="25" y="30" width="3" height="2" fill="#1E162B" />
            <rect x="28" y="32" width="2" height="1.5" fill="#1E162B" />
            <rect x="30" y="30" width="2" height="2" fill="#1E162B" />
            <rect x="32" y="32" width="2" height="1.5" fill="#1E162B" />
            <rect x="34" y="30" width="3" height="2" fill="#1E162B" />
          </>
        )}

        {/* Little pixel paws */}
        <rect x="11" y="34" width="7" height="4" fill={hornColor} stroke="#1E162B" strokeWidth="1.5" />
        <rect x="44" y="34" width="7" height="4" fill={hornColor} stroke="#1E162B" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

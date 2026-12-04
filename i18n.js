// ===================== IDIOMA / LANGUAGE (ES ⇄ EN) =====================
// Traduce toda la interfaz entre Español e Inglés sin tocar la lógica de la app:
// observa el DOM y reemplaza cada texto (y los atributos placeholder/title) usando
// el diccionario de abajo. Funciona en ambas direcciones, así que no importa si el
// texto original de la app está en español o en inglés.
//
// Para agregar un texto nuevo: añade un par ['texto en español', 'text in English'].
// En PATTERNS se pueden usar comodines:
//   {n}, {n2}, {n3} → números (12, 8.5, 3:20…)
//   {s}, {s2}       → cualquier texto (nombres de artistas, álbumes…), se copia tal cual
//   {t}, {t2}       → texto que también se traduce (ej. "hace 2 años")
(function () {
    'use strict';

    const PAIRS = [
        // ---- Login ----
        ['Inicia sesión para acceder a tu biblioteca.', 'Sign in to access your library.'],
        ['Continuar con Google', 'Continue with Google'],
        ['o con correo', 'or with email'],
        ['Correo', 'Email'],
        ['Contraseña', 'Password'],
        ['Entrar', 'Sign in'],
        ['tucorreo@ejemplo.com', 'you@example.com'],
        ['Ingresa tu correo y contraseña.', 'Enter your email and password.'],
        ['Este sitio todavía no está autorizado en Firebase (Authentication → Settings → Authorized domains).', 'This site is not authorized in Firebase yet (Authentication → Settings → Authorized domains).'],
        ['El inicio con Google no está activado en Firebase (Authentication → Sign-in method → Google).', 'Google sign-in is not enabled in Firebase (Authentication → Sign-in method → Google).'],
        ['Sin conexión. Revisa tu internet e intenta de nuevo.', 'No connection. Check your internet and try again.'],
        ['Ya existe una cuenta con ese correo. Entra con correo y contraseña.', 'An account with that email already exists. Sign in with email and password.'],
        ['Correo o contraseña incorrectos.', 'Wrong email or password.'],
        ['No existe una cuenta con ese correo. Usa "Continuar con Google".', 'There is no account with that email. Use "Continue with Google".'],

        // ---- Header ----
        ['Cargar Biblioteca', 'Load Library'],
        ['Guardar Biblioteca', 'Save Library'],
        ['Cerrar Sesión', 'Sign Out'],
        ['Cerrar sesión', 'Sign out'],
        ['Cargar tu archivo .ara de biblioteca', 'Load your .ara library file'],
        ['Guardar toda la biblioteca como archivo .ara', 'Save the whole library as an .ara file'],

        // ---- Tabs ----
        ['Mi Biblioteca', 'My Library'],
        ['Por escuchar', 'To Listen'],
        ['Artistas', 'Artists'],
        ['Explorar', 'Explore'],
        ['Torneo', 'Tournament'],
        ['Duelo', 'Duel'],

        // ---- Editor ----
        ['✅ Cuando termines de puntear un álbum, agrégalo a tu biblioteca para guardarlo.', '✅ When you finish rating an album, add it to your library to save it.'],
        ['＋ Agregar a la Biblioteca', '＋ Add to Library'],
        ['Agregar a la Biblioteca', 'Add to Library'],
        ['Datos del álbum', 'Metadata'],
        ['Buscar', 'Search'],
        ['Busca como quieras: zuurkey everything mixtape', 'Search however you like: zuurkey everything mixtape'],
        ['Artista', 'Artist'],
        ['Álbum', 'Album'],
        ['Ej. Concrete Boys', 'E.g. Concrete Boys'],
        ["Ej. It's Us Vol. 2", "E.g. It's Us Vol. 2"],
        ['Ej. Drip Season', 'E.g. Drip Season'],
        ['Portada (Manual / Leaks)', 'Cover Art (Manual / Leaks)'],
        ['Subir Imagen', 'Upload Image'],
        ['Borrar', 'Remove'],
        ['Año de lanzamiento', 'Release Year'],
        ['Tipo', 'Type'],
        ['Automático', 'Automatic'],
        ['Fecha exacta (opcional)', 'Exact date (optional)'],
        ['Se usa para aniversarios en Explorar. Al ponerla, el año se llena solo.', 'Used for anniversaries in Explore. When you set it, the year fills in automatically.'],
        ['Serie / Saga (opcional)', 'Series / Saga (optional)'],
        ['Modo de la app', 'App Mode'],
        ['Puntuación (1-10) & Gráfica', 'Rating (1-10) & Chart'],
        ['Ranking (Solo ordenar canciones)', 'Ranking (Just order the songs)'],
        ['Canciones y Editor', 'Tracklist & Editor'],
        ['Resalta en verde las canciones que van a tu playlist (según el mínimo elegido en la pestaña Playlist)', 'Highlights in green the songs that go to your playlist (based on the minimum chosen in the Playlist tab)'],
        ['↓ Ordenar por nota', '↓ Sort by Score'],
        ['↺ Restaurar orden', '↺ Restore Order'],
        ['Reiniciar notas', 'Reset Scores'],
        ['Nueva sesión', 'New Session'],
        ['+ Canción', '+ Track'],
        ['Arrastrar para ordenar', 'Drag to reorder'],
        ['+ feat. (artista)', '+ feat. (artist)'],
        ['Artista(s) invitado(s) en esta canción — separados por coma. La nota contará también en su perfil.', 'Guest artist(s) on this track — comma separated. The score will also count on their profile.'],
        ['Nombre de la canción', 'Track name'],
        ['Calificación visual (Arrastra los puntos)', 'Visual Rating (drag the points)'],
        ['Zoom automático', 'Auto zoom'],
        ['Nota general', 'Overall Score'],
        ['Artista', 'Artist'],
        ['Título del álbum', 'Album Title'],
        ['Año', 'Year'],
        ['DURACIÓN', 'TIME'],
        ['CANCIÓN', 'TRACK TITLE'],
        ['NOTA', 'RATE'],
        ['Exportar PDF', 'Export PDF'],
        ['Guardar Imagen', 'Save Image'],
        ['Nota', 'Score'],

        // ---- Library ----
        ['Álbumes', 'Albums'],
        ['Artistas →', 'Artists →'],
        ['Ver todos los artistas', 'Click to see all artists'],
        ['Nota promedio por álbum', 'AVG Album Score'],
        ['Nota promedio por EP', 'AVG EP Score'],
        ['Nota promedio por canción', 'AVG Song Score'],
        ['Año dorado', 'Golden Year'],
        ['Las flechas muestran cuánto se movió cada álbum desde que empezó el ciclo. Cada 10 álbumes nuevos empieza uno nuevo.', 'The arrows show how much each album moved since the cycle started. A new cycle starts every 10 new albums.'],
        ['Buscar artista o álbum...', 'Search artist or album...'],
        ['Buscar artista...', 'Search artist...'],
        ['Buscar serie...', 'Search series...'],
        ['Buscar álbum o artista...', 'Search album or artist...'],
        ['Buscar...', 'Search...'],
        ['Toca para ver Editar / Eliminar', 'Tap to see Edit / Delete'],
        ['Editar', 'Edit'],
        ['Eliminar', 'Delete'],
        ['Artista desconocido', 'Unknown Artist'],
        ['Álbum desconocido', 'Unknown Album'],
        ['NUEVO', 'NEW'],
        ['Todavía no tienes EPs', "You don't have any EPs yet"],
        ['Un proyecto cuenta como EP si tiene menos de 10 canciones y dura menos de 30 min. También puedes marcarlo como EP a mano en el campo "Tipo" del Editor.', 'A project counts as an EP if it has fewer than 10 songs and lasts under 30 min. You can also mark it as an EP manually in the "Type" field of the Editor.'],
        ['Tu biblioteca está vacía', 'Your library is empty'],
        ['Puntea un álbum en el Editor y presiona', 'Rate an album in the Editor and press'],
        ['"Agregar a la Biblioteca"', '"Add to Library"'],
        ['para empezar a construir tu colección.', 'to start building your collection.'],
        ['Sin resultados', 'No results'],
        ['Ninguno coincide con la búsqueda y la duración elegida. Prueba con "Todo".', 'Nothing matches the search and chosen duration. Try "All".'],
        ['No hay álbumes que coincidan con tu búsqueda.', 'No albums match your search.'],
        ['No hay álbumes que coincidan.', 'No albums match.'],
        ['¿Estás seguro?', 'Are you sure?'],
        ['Esta acción no se puede deshacer.', 'This action cannot be undone.'],
        ['Cancelar', 'Cancel'],
        ['Eliminar álbum', 'Delete album'],
        ['¿Eliminar este álbum de tu biblioteca? No afecta tu archivo .ara guardado.', 'Delete this album from your library? Your saved .ara file is not affected.'],
        ['Resultados Encontrados', 'Results Found'],

        // ---- Sort bars ----
        ['Ordenar', 'Sort'],
        ['Tengo', 'I have'],
        ['Duración', 'Duration'],
        ['Todo', 'All'],
        ['Guardado', 'Saved'],
        ['Canciones', 'Songs'],
        ['Agregado', 'Added'],
        ['Relación', 'Ratio'],
        ['Promedio', 'Average'],
        ['Minutos', 'Minutes'],
        ['Los más antiguos primero', 'Oldest first'],
        ['Los más recientes primero', 'Newest first'],
        ['Los más cortos primero', 'Shortest first'],
        ['Los más largos primero', 'Longest first'],
        ['Las más cortas primero', 'Shortest first'],
        ['Las más largas primero', 'Longest first'],
        ['Menos canciones primero', 'Fewest songs first'],
        ['Más canciones primero', 'Most songs first'],
        ['Peor nota primero', 'Lowest score first'],
        ['Mejor nota primero', 'Highest score first'],
        ['Álbumes de A → Z', 'Albums A → Z'],
        ['Álbumes de Z → A', 'Albums Z → A'],
        ['Artistas de A → Z', 'Artists A → Z'],
        ['Artistas de Z → A', 'Artists Z → A'],
        ['Los primeros que agregaste', 'First added first'],
        ['Los últimos que agregaste', 'Last added first'],
        ['Peor relación nota-cantidad primero', 'Worst score-to-count ratio first'],
        ['Mejor relación nota-cantidad primero', 'Best score-to-count ratio first'],
        ['Peor promedio primero', 'Lowest average first'],
        ['Mejor promedio primero', 'Highest average first'],
        ['Menos canciones punteadas primero', 'Fewest rated songs first'],
        ['Más canciones punteadas primero', 'Most rated songs first'],
        ['Menos álbumes primero', 'Fewest albums first'],
        ['Más álbumes primero', 'Most albums first'],
        ['Menos minutos escuchados primero', 'Fewest minutes listened first'],
        ['Más minutos escuchados primero', 'Most minutes listened first'],
        ['Menos entregas primero', 'Fewest entries first'],
        ['Más entregas primero', 'Most entries first'],
        ['toca el mismo botón otra vez para invertir el orden', 'tap the same button again to reverse the order'],

        // ---- Queue ----
        ['Pendientes', 'Pending'],
        ['En curso', 'In progress'],
        ['EN CURSO', 'IN PROGRESS'],
        ['De música pendiente', 'Of pending music'],
        ['Empezar', 'Start'],
        ['Quitar', 'Remove'],
        ['Empezar álbum', 'Start album'],
        ['Lo que tienes ahora en el Editor se va a reemplazar. Si no lo agregaste a la biblioteca, guárdalo primero en Por escuchar.', "What you have in the Editor now will be replaced. If you didn't add it to the library, save it first in To Listen."],
        ['No tienes álbumes pendientes', 'You have no pending albums'],
        ['Cuando busques un álbum en el Editor, toca', 'When you search for an album in the Editor, tap'],
        ['en el resultado y se guarda aquí con su tracklist listo. Al terminar de puntearlo y agregarlo a tu biblioteca, sale de esta lista solo.', 'on the result and it gets saved here with its tracklist ready. Once you rate it and add it to your library, it leaves this list automatically.'],
        ['Nada cabe en ese tiempo', 'Nothing fits in that time'],
        ['Ningún álbum pendiente coincide. Prueba con más tiempo o quita la búsqueda.', 'No pending album matches. Try more time or clear the search.'],
        ['Guardar para escucharlo después (con su tracklist ya cargado)', 'Save to listen later (with its tracklist already loaded)'],
        ['hoy', 'today'],
        ['ayer', 'yesterday'],
        ['mañana', 'tomorrow'],
        ['este año', 'this year'],

        // ---- Artists ----
        ['Solo artistas con álbum propio puntuado', 'Only artists with their own rated album'],
        ['Mínimo 10 canciones punteadas', 'At least 10 rated songs'],
        ['Nota promedio por artista', 'AVG Artist Score'],
        ['Poner/cambiar foto de artista', 'Set/change artist photo'],
        ['Subir foto de artista', 'Upload artist photo'],
        ['Sin tracks puntuados aún', 'No rated tracks yet'],
        ['← Volver a lista de artistas', '← Back to artist list'],
        ['No hay canciones punteadas para este artista.', 'There are no rated songs for this artist.'],
        ['Promedio del Artista', 'Artist Average'],
        ['Canción Favorita', 'Favorite Song'],
        ['No hay artistas en tu biblioteca', 'There are no artists in your library'],
        ['Agrega álbumes con canciones punteadas para explorar perfiles de artistas.', 'Add albums with rated songs to explore artist profiles.'],
        ['No hay artistas que coincidan con tu búsqueda o filtros.', 'No artists match your search or filters.'],
        ['Artistas', 'Artists'],

        // ---- Series ----
        ['Nota promedio por serie', 'AVG Series Score'],
        ['Todavía no tienes series', "You don't have any series yet"],
        ['Al crear o editar un álbum, ponle el mismo nombre de "Serie / Saga" a las entregas que quieras agrupar (ej. "Drip Season").', 'When creating or editing an album, give the same "Series / Saga" name to the entries you want to group (e.g. "Drip Season").'],
        ['No hay series que coincidan con tu búsqueda.', 'No series match your search.'],
        ['← Volver a Series', '← Back to Series'],
        ['Promedio Combinado de la Serie', 'Combined Series Average'],
        ['Entregas de la Serie', 'Series Entries'],

        // ---- Explore ----
        ['Abrir en el Editor', 'Open in the Editor'],
        ['Aún no hay nada que explorar', 'Nothing to explore yet'],
        ['Agrega álbumes a tu biblioteca y aquí verás aniversarios, estrenos del mes y tu cápsula del tiempo.', "Add albums to your library and here you'll see anniversaries, this month's releases and your time capsule."],
        ['Sin el día y el mes no pueden salir en aniversarios ni en estrenos del mes. Puedo buscarlas por ti, o puedes ponerlas a mano en el Editor (campo "Fecha exacta").', 'Without the day and month they can\'t show up in anniversaries or this month\'s releases. I can look them up for you, or you can set them manually in the Editor ("Exact date" field).'],
        ['Completar fechas', 'Fill in dates'],
        ['Ver cuáles', 'See which ones'],
        ['Hoy cumplen años', 'Anniversaries today'],
        ['Buen día para volver a escucharlos.', 'A good day to listen to them again.'],
        ['Próximos aniversarios', 'Upcoming anniversaries'],
        ['Los que cumplen años en los próximos 30 días.', 'The ones with anniversaries in the next 30 days.'],
        ['Ninguno de tus álbumes con fecha cumple años en los próximos 30 días.', 'None of your dated albums has an anniversary in the next 30 days.'],
        ['Álbumes de tu biblioteca que salieron este mes, de cualquier año.', 'Albums in your library released this month, in any year.'],
        ['Cápsula del tiempo', 'Time capsule'],
        ['Los que llevas más tiempo sin volver a puntear. ¿Sigues pensando lo mismo?', "The ones you haven't re-rated in the longest time. Do you still feel the same?"],
        ['Re-escuchar', 'Re-listen'],

        // ---- Playlist ----
        ['Por álbumes', 'By albums'],
        ['Por artista', 'By artist'],
        ['Nota mínima', 'Minimum score'],
        ['8+ · Playlist', '8+ · Playlist'],
        ['9+ · Muy buenas', '9+ · Very good'],
        ['10 · Perfectas', '10 · Perfect'],
        ['Orden', 'Order'],
        ['Orden del álbum', 'Album order'],
        ['Mayor nota primero', 'Highest score first'],
        ['Seleccionar visibles', 'Select visible'],
        ['Limpiar', 'Clear'],
        ['Incluye sus álbumes y las canciones donde aparece como feat.', 'Includes their albums and the songs where they appear as a feature.'],
        ['-- Elige un artista --', '-- Pick an artist --'],
        ['Sin título', 'Untitled'],
        ['Arma tu playlist', 'Build your playlist'],
        ['Elige uno o varios álbumes a la izquierda.', 'Pick one or more albums on the left.'],
        ['Elige un artista a la izquierda.', 'Pick an artist on the left.'],
        ['Prueba bajando la nota mínima o agregando más álbumes.', 'Try lowering the minimum score or adding more albums.'],
        ['Copiar lista', 'Copy list'],
        ['⚠️ No se pudo copiar', "⚠️ Couldn't copy"],

        // ---- Tournament ----
        ['Torneo de Canciones', 'Song Tournament'],
        ['Elige una banda de dificultad — así compites entre canciones parecidas, no un 9 aplastando a un 6.', 'Pick a difficulty band — so similar songs compete, not a 9 crushing a 6.'],
        ['Especial', 'Special'],
        ['Ver Ranking de Canciones', 'View Song Ranking'],
        ['Ranking de Canciones', 'Song Ranking'],
        ['← Elegir otra banda', '← Pick another band'],
        ['Cambiar por otra canción al azar de esta banda', 'Swap for another random song from this band'],
        ['Cambiar', 'Swap'],
        ['Canciones del torneo', 'Tournament songs'],
        ['← Volver', '← Back'],
        ['Comenzar torneo', 'Start tournament'],
        ['Siguiente Match →', 'Next Match →'],
        ['✕ Cancelar torneo', '✕ Cancel tournament'],
        ['Nuevo Torneo →', 'New Tournament →'],
        ['Más Victorias', 'Most Wins'],
        ['Más Derrotas', 'Most Losses'],
        ['Mejor % Victorias', 'Best Win %'],
        ['Sin banda activa', 'No active band'],
        ['Sin banda', 'No band'],
        ['Todavía no has jugado ningún torneo.', "You haven't played any tournament yet."],
        ['🗑️ Reiniciar Ranking', '🗑️ Reset Ranking'],
        ['Reiniciar ranking de canciones', 'Reset song ranking'],
        ['Esto borra todas las victorias, derrotas y veces jugadas de todas las canciones en Torneo. No afecta tus notas ni tu biblioteca.', 'This erases all wins, losses and times played for every song in Tournament. It does not affect your scores or your library.'],
        ['⚠️ Necesitas al menos 8 canciones en esa banda.', '⚠️ You need at least 8 songs in that band.'],
        ['⚠️ Ya no quedan más canciones en esta banda para cambiar', '⚠️ There are no more songs in this band to swap in'],
        ['🗑️ Ranking de canciones reiniciado', '🗑️ Song ranking reset'],
        ['✏️ Nota actualizada en toda tu biblioteca', '✏️ Score updated across your whole library'],
        ['Desde que juegas estos minijuegos:', 'Since you started playing these minigames:'],
        ['cambio neto:', 'net change:'],

        // ---- Duel ----
        ['Duelo de Artistas', 'Artist Duel'],
        ['Elige dos artistas — se enfrentan ronda por ronda con canciones al azar de cada uno.', 'Pick two artists — they face off round by round with random songs from each.'],
        ['Elegir rondas →', 'Choose rounds →'],
        ['Duelo Aleatorio', 'Random Duel'],
        ['Ver Ranking de Artistas', 'View Artist Ranking'],
        ['Ranking de Artistas', 'Artist Ranking'],
        ['¿Cuántas rondas quieres jugar?', 'How many rounds do you want to play?'],
        ['← Elegir otros artistas', '← Pick other artists'],
        ['🤝 Empate (ronda neutra)', '🤝 Tie (neutral round)'],
        ['🤏 Empate exacto según tus notas, pero elegiste un ganador.', '🤏 Exact tie according to your scores, but you picked a winner.'],
        ['Ver Resultado →', 'See Result →'],
        ['Siguiente Ronda →', 'Next Round →'],
        ['✕ Cancelar duelo', '✕ Cancel duel'],
        ['🤝 Empate general', '🤝 Overall tie'],
        ['Nuevo Duelo →', 'New Duel →'],
        ['Todavía no has jugado ningún duelo.', "You haven't played any duel yet."],
        ['Reiniciar ranking de artistas', 'Reset artist ranking'],
        ['Esto borra todas las victorias, derrotas y duelos jugados de todos los artistas. No afecta tus notas ni tu biblioteca.', 'This erases all wins, losses and duels played for every artist. It does not affect your scores or your library.'],
        ['🗑️ Ranking de artistas reiniciado', '🗑️ Artist ranking reset'],
        ['Necesitas al menos 2 artistas con álbum propio puntuado', 'You need at least 2 artists with their own rated album'],
        ['Los artistas que solo aparecen como "feat." en una canción no cuentan para el duelo — puntea un álbum completo suyo para que califiquen.', 'Artists who only appear as a "feat." on a song don\'t count for the duel — rate a full album of theirs so they qualify.'],
        ['⚠️ Necesitas al menos 2 artistas con álbum propio y 3+ canciones puntuadas.', '⚠️ You need at least 2 artists with their own album and 3+ rated songs.'],
        ['⚠️ Elige ambos artistas.', '⚠️ Pick both artists.'],
        ['⚠️ Elige dos artistas distintos.', '⚠️ Pick two different artists.'],
        ['⚠️ Ambos artistas necesitan al menos 3 canciones puntuadas.', '⚠️ Both artists need at least 3 rated songs.'],

        // ---- Search ----
        ['⏳ Buscando...', '⏳ Searching...'],
        ['⏳ Cargando...', '⏳ Loading...'],
        ['⚠️ Escribe el artista, el álbum, o ambos', '⚠️ Type the artist, the album, or both'],
        ['No hubo conexión con ninguna fuente de búsqueda. Revisa tu internet e intenta de nuevo.', "Couldn't connect to any search source. Check your internet and try again."],
        ['No se encontró en ninguna fuente. Si el proyecto solo está en SoundCloud o YouTube no va a aparecer: llénalo a mano.', "It wasn't found in any source. If the project is only on SoundCloud or YouTube it won't show up: fill it in manually."],
        ['Error de conexión inesperado.', 'Unexpected connection error.'],
        ['⚠️ No se pudo cargar el tracklist. Llénalo a mano.', "⚠️ Couldn't load the tracklist. Fill it in manually."],
        ['Error al cargar el tracklist.', 'Error loading the tracklist.'],
        ['✓ Guardado', '✓ Saved'],

        // ---- Toasts / messages ----
        ['✅ Biblioteca guardada como archivo .ara', '✅ Library saved as an .ara file'],
        ['El archivo no parece ser una biblioteca ARA válida.', "The file doesn't look like a valid ARA library."],
        ['Error al leer el archivo. Asegúrate de que sea un archivo .ara válido.', 'Error reading the file. Make sure it is a valid .ara file.'],
        ['⚠️ Sin conexión a la nube — usando copia local', '⚠️ No cloud connection — using local copy'],
        ['⏳ Subiendo foto de artista...', '⏳ Uploading artist photo...'],
        ['✅ Foto de artista actualizada', '✅ Artist photo updated'],
        ['⚠️ Agrega al menos un artista o álbum primero.', '⚠️ Add at least an artist or album first.'],
        ['⏳ Subiendo portada...', '⏳ Uploading cover...'],
        ['✏️ Álbum actualizado en la biblioteca', '✏️ Album updated in the library'],
        ['✅ Álbum agregado a la biblioteca', '✅ Album added to the library'],
        ['📝 Álbum cargado en el editor', '📝 Album loaded in the editor'],
        ['🗑️ Álbum eliminado', '🗑️ Album deleted'],
        ['✏️ Nota actualizada en el catálogo global', '✏️ Score updated in the global catalog'],
        ['📝 Ya estaba en Por escuchar', '📝 It was already in To Listen'],
        ['📚 Ese álbum ya está en tu biblioteca', '📚 That album is already in your library'],
        ['⚠️ Busca o escribe un álbum primero', '⚠️ Search or type an album first'],
        ['↓ Tracks ordenados por score', '↓ Tracks sorted by score'],
        ['↓ Canciones ordenadas por nota', '↓ Tracks sorted by score'],
        ['↺ Orden original restaurado', '↺ Original order restored'],
        ['Se borrará el editor actual. Tu biblioteca NO se verá afectada.', 'The current editor will be cleared. Your library will NOT be affected.'],
        ['🆕 Nueva sesión iniciada', '🆕 New session started'],

        // ---- Language button ----
        ['Cambiar idioma', 'Change language'],
    ];

    const PATTERNS = [
        // Editor / tipo
        ['({n} canciones{s})', '({n} songs{s})'],
        ['({n} canciones)', '({n} songs)'],
        ['→ Álbum ({n} canciones{s})', '→ Album ({n} songs{s})'],
        ['→ Álbum ({n} canciones)', '→ Album ({n} songs)'],
        ['→ EP ({n} canciones{s})', '→ EP ({n} songs{s})'],
        ['→ EP ({n} canciones)', '→ EP ({n} songs)'],
        ['Canción {n}', 'Track {n}'],
        ['Nota: {n}', 'Score: {n}'],
        ['Playlist ({n})', 'Playlist ({n})'],

        // Library
        ['📊 Movimiento del ciclo · {n}/{n2} álbumes nuevos', '📊 Cycle movement · {n}/{n2} new albums'],
        ['🏔️ En su pico: #{n}', '🏔️ At its peak: #{n}'],
        ['🏔️ Pico #{n} · Ahora #{n2}', '🏔️ Peak #{n} · Now #{n2}'],
        ['{n} canciones · {s}', '{n} songs · {s}'],
        ['{n} canciones · {s}', '{n} tracks · {s}'],
        ['{s} · {n} canciones', '{s} · {n} songs'],
        ['{s} · {n} canciones', '{s} · {n} tracks'],
        ['{n} canciones', '{n} songs'],
        ['{n} canciones', '{n} tracks'],
        ['🏆 Mérito: {n} de promedio en {n2} canciones', '🏆 Merit: {n} avg across {n2} tracks'],
        ['⭐ Mérito: {n} de promedio en {n2} canciones', '⭐ Merit: {n} avg across {n2} tracks'],
        ['💿 Álbumes ({n})', '💿 Albums ({n})'],
        ['🎶 EPs ({n})', '🎶 EPs ({n})'],
        ['✅ Biblioteca cargada: {n} álbumes', '✅ Library loaded: {n} albums'],
        ['⏳ Migrando {n} portada(s) pesada(s) a Storage...', '⏳ Migrating {n} heavy cover(s) to Storage...'],
        ['⚠️ No se pudo migrar la portada de "{s}": {s2}', '⚠️ Couldn\'t migrate the cover of "{s}": {s2}'],
        ['⚠️ No se pudo sincronizar con la nube: {s}', "⚠️ Couldn't sync with the cloud: {s}"],
        ['⚠️ Error leyendo datos de la nube: {s}', '⚠️ Error reading cloud data: {s}'],
        ['⚠️ Error subiendo la foto: {s}', '⚠️ Error uploading the photo: {s}'],
        ['⚠️ No se pudo subir la portada, se guardó localmente: {s}', "⚠️ Couldn't upload the cover, it was saved locally: {s}"],
        ['Cerrar sesión ({s})', 'Sign out ({s})'],

        // Sort bar
        ['{t} · toca el mismo botón otra vez para invertir el orden · mostrando {n} de {n2}', '{t} · tap the same button again to reverse the order · showing {n} of {n2}'],
        ['{t} · toca el mismo botón otra vez para invertir el orden', '{t} · tap the same button again to reverse the order'],
        ['{t} ↓', '{t} ↓'],
        ['{t} ↑', '{t} ↑'],

        // Queue
        ['{s} · {n} canciones · guardado {t}', '{s} · {n} songs · saved {t}'],
        ['{n} canciones · guardado {t}', '{n} songs · saved {t}'],
        ['{s} · {n} canciones · guardado', '{s} · {n} songs · saved'],
        ['{n} canciones · guardado', '{n} songs · saved'],
        ['📝 "{s}" guardado en Por escuchar', '📝 "{s}" saved in To Listen'],
        ['▶ "{s}" cargado en el Editor', '▶ "{s}" loaded in the Editor'],
        ['🗑️ "{s}" quitado de Por escuchar', '🗑️ "{s}" removed from To Listen'],
        ['hace {n} días', '{n} days ago'],
        ['hace {n} semanas', '{n} weeks ago'],
        ['hace {n} meses', '{n} months ago'],
        ['hace {n} años', '{n} years ago'],
        ['hace {n} año', '{n} year ago'],
        ['Mostrar también {n} singles', 'Also show {n} singles'],
        ['Mostrar también {n} single', 'Also show {n} single'],

        // Artists
        ['{n} canciones punteadas', '{n} rated songs'],
        ['🎧 {n} canciones{s}', '🎧 {n} tracks{s}'],
        ['🎧 {n} canción{s}', '🎧 {n} track{s}'],
        ['Elegir: {s}', 'Pick: {s}'],
        ['Catálogo de Canciones ({n})', 'Song Catalog ({n})'],
        ['{s} ({n} canciones)', '{s} ({n} tracks)'],

        // Series
        ['📚 {n} álbumes', '📚 {n} albums'],
        ['📚 {n} álbum', '📚 {n} album'],
        ['{n} álbumes · {n2} canciones combinadas', '{n} albums · {n2} combined songs'],
        ['{s} · {s2} · {n} canciones', '{s} · {s2} · {n} tracks'],

        // Explore
        ['📌 {n} álbumes sin fecha exacta', '📌 {n} albums without an exact date'],
        ['📌 {n} álbum sin fecha exacta', '📌 {n} album without an exact date'],
        ['{s} · 🎂 cumple {n} años hoy', '{s} · 🎂 turns {n} today'],
        ['{s} · 🎂 cumple {n} año hoy', '{s} · 🎂 turns {n} today'],
        ['{s} · cumple {n} años el {s2}', '{s} · turns {n} on {s2}'],
        ['{s} · cumple {n} año el {s2}', '{s} · turns {n} on {s2}'],
        ['{s} · {n} de {s2} de {n2}', '{s} · {s2} {n}, {n2}'],
        ['{s} · punteado {t}', '{s} · rated {t}'],
        ['en {n} días', 'in {n} days'],
        ['📆 Estrenados en {s}', '📆 Released in {s}'],
        ['Ninguno de tus álbumes con fecha salió en {s}.', 'None of your dated albums came out in {s}.'],
        ['⏳ Buscando {n}/{n2}...', '⏳ Searching {n}/{n2}...'],
        ['✅ {n} fechas completadas · {n2} sin encontrar (ponlas a mano en el Editor)', '✅ {n} dates filled in · {n2} not found (set them manually in the Editor)'],
        ['✅ {n} fecha completada · {n2} sin encontrar (ponlas a mano en el Editor)', '✅ {n} date filled in · {n2} not found (set them manually in the Editor)'],
        ['✅ {n} fechas completadas', '✅ {n} dates filled in'],
        ['✅ {n} fecha completada', '✅ {n} date filled in'],

        // Playlist
        ['Elige uno o varios álbumes a la izquierda. Aquí aparecen las canciones con nota {s}.', 'Pick one or more albums on the left. Songs scored {s} show up here.'],
        ['Elige un artista a la izquierda. Aquí aparecen las canciones con nota {s}.', 'Pick an artist on the left. Songs scored {s} show up here.'],
        ['Ninguna canción llega a {s}', 'No song reaches {s}'],
        ['{n} canciones con nota {s}', '{n} songs scored {s}'],
        ['{n} canción con nota {s}', '{n} song scored {s}'],
        ['{n} álbumes', '{n} albums'],
        ['📋 {n} canciones copiadas', '📋 {n} songs copied'],

        // Tournament
        ['{n} canciones disponibles', '{n} songs available'],
        ['{n} canción disponible', '{n} song available'],
        ['{n} rondas', '{n} rounds'],
        ['{n} ronda', '{n} round'],
        ['Banda {t}', 'Band {t}'],
        ['🎯 Banda {t}', '🎯 Band {t}'],
        ['{n} canciones disponibles. ¿De cuántas quieres el bracket?', '{n} songs available. How many songs do you want in the bracket?'],
        ['Banda {t} · {n} canciones{s}. Agrégalas a tu playlist; si alguna no te convence, cámbiala. Los enfrentamientos se sortean al azar cuando empieces, y otra vez en cada ronda.', 'Band {t} · {n} songs{s}. Add them to your playlist; if one doesn\'t convince you, swap it. Matchups are drawn at random when you start, and again every round.'],
        ['🔄 Entró "{s}"', '🔄 "{s}" is in'],
        ['🏆 {n}V - {n2}D histórico', '🏆 {n}W - {n2}L all-time'],
        ['🏆 {n}V - {n2}D · {s}', '🏆 {n}W - {n2}L · {s}'],
        ['🏆 {n}V - {n2}D', '🏆 {n}W - {n2}L'],
        ['🏆 {n}V - {n2}D ({n3} duelos) · {s}', '🏆 {n}W - {n2}L ({n3} duels) · {s}'],
        ['🏆 {n}V - {n2}D ({n3} duelos)', '🏆 {n}W - {n2}L ({n3} duels)'],
        ['✅ Coherente — tu elección coincide con tus notas ({n} vs {n2}).', '✅ Consistent — your pick matches your scores ({n} vs {n2}).'],
        ['🤏 Empate exacto según tus notas, pero avanzó "{s}".', '🤏 Exact tie according to your scores, but "{s}" advanced.'],
        ['⚠️ Según tus notas debería haber ganado "{s}" ({n} vs {n2}), pero avanza tu elección igual. Puedes corregir la nota arriba.', '⚠️ According to your scores "{s}" should have won ({n} vs {n2}), but your pick advances anyway. You can fix the score above.'],
        ['Ronda {n} de {n2} · Match {n3}', 'Round {n} of {n2} · Match {n3}'],
        ['{s} · Nota: {n}', '{s} · Score: {n}'],
        ['🏆 {n} victorias históricas en torneos', '🏆 {n} all-time tournament wins'],
        ['{n} notas subidas', '{n} scores raised'],
        ['{n} bajadas', '{n} lowered'],
        ['{s} puntos', '{s} points'],

        // Duel
        ['✅ Coherente — tu voto coincide con tus notas ({n} vs {n2}).', '✅ Consistent — your vote matches your scores ({n} vs {n2}).'],
        ['⚠️ Según tus notas debería ganar "{s}" en esta ronda ({n} vs {n2}). Puedes corregir la nota arriba.', '⚠️ According to your scores "{s}" should win this round ({n} vs {n2}). You can fix the score above.'],
        ['Ronda {n}', 'Round {n}'],
        ['🏆 {s} gana el duelo', '🏆 {s} wins the duel'],
        ['🏆 {s}: {n} duelos ganados', '🏆 {s}: {n} duels won'],
        ['Promedio actual: {n}', 'Current average: {n}'],
    ];

    // ---------------------------------------------------------------
    const STORAGE_KEY = 'ara_lang';
    let lang = 'es';
    try { lang = localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es'; } catch (e) {}

    const maps = { en: new Map(), es: new Map() }; // destino → (texto origen → texto destino)
    PAIRS.forEach(([es, en]) => {
        if (es === en) return;
        if (!maps.en.has(es)) maps.en.set(es, en);
        if (!maps.es.has(en)) maps.es.set(en, es);
    });

    const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    function compile(from, to) {
        const names = [];
        const re = escRe(from).replace(/\\\{([nst]\d?)\\\}/g, (_, name) => {
            names.push(name);
            return name[0] === 'n' ? '([\\d.,:/]+)' : '(.+?)';
        });
        return { re: new RegExp('^' + re + '$'), names, to };
    }
    const patterns = { en: [], es: [] };
    // Los patrones más específicos (con más texto fijo) se prueban primero.
    const fixedLen = s => s.replace(/\{[nst]\d?\}/g, '').length;
    PATTERNS.slice().sort((a, b) => fixedLen(b[0]) - fixedLen(a[0])).forEach(([es, en]) => {
        patterns.en.push(compile(es, en));
        patterns.es.push(compile(en, es));
    });

    function lookup(s, target, depth) {
        const hit = maps[target].get(s);
        if (hit !== undefined) return hit;
        for (const p of patterns[target]) {
            const m = p.re.exec(s);
            if (!m) continue;
            const vals = {};
            p.names.forEach((name, i) => {
                const v = m[i + 1];
                vals[name] = name[0] === 't' && depth < 3 ? translate(v, target, depth + 1) : v;
            });
            return p.to.replace(/\{([nst]\d?)\}/g, (_, name) => vals[name] !== undefined ? vals[name] : '');
        }
        return null;
    }

    // Traduce un texto completo al idioma destino; si no lo conoce, lo deja igual.
    function translate(text, target, depth = 0) {
        if (!text || typeof text !== 'string') return text;
        const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
        const core = m[2];
        if (!core || !/\p{L}/u.test(core)) return text;
        let r = lookup(core, target, depth);
        // Si no lo encuentra, quita emojis/símbolos (y luego también números) del principio
        // y del final y vuelve a intentar (ej. "📂 Load Library", "Artists →", "🎧 24 álbumes").
        const strips = [
            /^([^\p{L}\p{N}"'¿¡]*)([\s\S]*?)([^\p{L}\p{N}"'?!.)]*)$/u,
            /^([^\p{L}"'¿¡]*)([\s\S]*?)([^\p{L}"'?!.)]*)$/u
        ];
        for (const re of strips) {
            if (r !== null) break;
            const pm = re.exec(core);
            if (pm && pm[2] && (pm[1] || pm[3])) {
                const inner = lookup(pm[2], target, depth);
                if (inner !== null) r = pm[1] + inner + pm[3];
            }
        }
        return r === null ? text : m[1] + r + m[3];
    }

    // ---------------- DOM ----------------
    const textRec = new WeakMap(); // nodo de texto → { src, out }
    const attrRec = new WeakMap(); // elemento → { attr: { src, out } }
    const ATTRS = ['placeholder', 'title'];
    const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'NOSCRIPT']);
    // Contenido del usuario (nombres de álbumes/canciones/artistas) que nunca se traduce.
    const SKIP_SELECTOR = '[data-no-i18n], .lib-card-album, .battle-name, .battle-artist, .artist-row-name, .duel-score-name';

    function skipped(el) {
        return !el || SKIP_TAGS.has(el.tagName) || (el.closest && el.closest(SKIP_SELECTOR));
    }

    function doText(node) {
        if (skipped(node.parentElement)) return;
        const cur = node.data;
        let rec = textRec.get(node);
        if (!rec || rec.out !== cur) rec = { src: cur };
        const out = translate(rec.src, lang);
        rec.out = out;
        textRec.set(node, rec);
        if (out !== cur) node.data = out;
    }

    function doAttr(el, attr) {
        if (skipped(el)) return;
        const cur = el.getAttribute(attr);
        if (cur === null) return;
        let recs = attrRec.get(el);
        if (!recs) { recs = {}; attrRec.set(el, recs); }
        let rec = recs[attr];
        if (!rec || rec.out !== cur) rec = { src: cur };
        const out = translate(rec.src, lang);
        rec.out = out;
        recs[attr] = rec;
        if (out !== cur) el.setAttribute(attr, out);
    }

    function walk(root) {
        if (!root) return;
        if (root.nodeType === 3) { doText(root); return; }
        if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
        if (root.nodeType === 1) {
            if (skipped(root)) return;
            ATTRS.forEach(a => root.hasAttribute(a) && doAttr(root, a));
        }
        const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        let n;
        while ((n = tw.nextNode())) {
            if (n.nodeType === 3) doText(n);
            else ATTRS.forEach(a => n.hasAttribute(a) && doAttr(n, a));
        }
    }

    const observer = new MutationObserver(muts => {
        for (const m of muts) {
            if (m.type === 'characterData') doText(m.target);
            else if (m.type === 'attributes') doAttr(m.target, m.attributeName);
            else m.addedNodes.forEach(walk);
        }
    });

    function updateLangButtons() {
        document.querySelectorAll('.lang-toggle').forEach(btn => {
            btn.textContent = lang === 'en' ? '🌐 Español' : '🌐 English';
            btn.title = lang === 'en' ? 'Cambiar a Español' : 'Switch to English';
        });
    }

    function setLang(next) {
        lang = next === 'en' ? 'en' : 'es';
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
        document.documentElement.lang = lang;
        walk(document.body);
        updateLangButtons();
        document.dispatchEvent(new CustomEvent('ara:langchange', { detail: { lang } }));
    }

    // alert() también se traduce
    const nativeAlert = window.alert.bind(window);
    window.alert = msg => nativeAlert(translate(String(msg), lang));

    function start() {
        document.documentElement.lang = lang;
        document.addEventListener('click', e => {
            const btn = e.target.closest && e.target.closest('.lang-toggle');
            if (btn) setLang(lang === 'en' ? 'es' : 'en');
        });
        walk(document.body);
        updateLangButtons();
        observer.observe(document.body, {
            subtree: true, childList: true, characterData: true,
            attributes: true, attributeFilter: ATTRS
        });
    }

    window.ARA_I18N = {
        get lang() { return lang; },
        setLang,
        toggle: () => setLang(lang === 'en' ? 'es' : 'en'),
        t: s => translate(s, lang),
        locale: () => (lang === 'en' ? 'en-US' : 'es')
    };

    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
})();

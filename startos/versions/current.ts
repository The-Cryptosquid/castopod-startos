import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.15.7:4',
  releaseNotes: {
    en_US: `Castopod itself stays at 1.15.7.

- **Media Storage** can now keep your media in a shared volume: a folder on the server, an attached drive or a network share, with no other service needed. Grant the volume to Castopod with Read/write access on Castopod's **Shared Volumes** page, back up Castopod, then choose it in **Media Storage**. Keep the drive or share connected: while it is offline, Castopod stops with a message and starts again once it is back.
- Safer shared volumes, after Start9's review: moving media to a network share no longer fails over file timestamps, a failed move can be retried, and the new **Reattach Shared Volume** action reconnects your media after restoring Castopod and its volume.`,
    es_ES: `Castopod sigue en la versión 1.15.7.

- **Almacenamiento de medios** ahora puede guardar tus medios en un volumen compartido: una carpeta del servidor, una unidad conectada o una carpeta compartida en red, sin necesidad de otro servicio. Concede el volumen a Castopod con acceso de Lectura/escritura en la página **Volúmenes compartidos** de Castopod, haz una copia de seguridad de Castopod y elígelo en **Almacenamiento de medios**. Mantén conectada la unidad o la carpeta compartida: mientras no esté disponible, Castopod se detiene con un mensaje y vuelve a iniciarse en cuanto esté de vuelta.
- Volúmenes compartidos más seguros, tras la revisión de Start9: mover los medios a una carpeta compartida en red ya no falla por las fechas de los archivos, un traslado fallido se puede reintentar y la nueva acción **Volver a conectar un volumen compartido** recupera tus medios tras restaurar Castopod y su volumen.`,
    de_DE: `Castopod selbst bleibt bei 1.15.7.

- **Medienspeicher** kann deine Medien jetzt in einem freigegebenen Volume ablegen: einem Ordner auf dem Server, einem angeschlossenen Laufwerk oder einer Netzwerkfreigabe, ohne weiteren Dienst. Gib das Volume auf Castopods Seite **Freigegebene Volumes** mit Lesen/Schreiben für Castopod frei, sichere Castopod und wähle es dann in **Medienspeicher**. Halte das Laufwerk oder die Freigabe verbunden: Solange es offline ist, hält Castopod mit einer Meldung an und startet wieder, sobald es zurück ist.
- Sicherere freigegebene Volumes nach dem Review von Start9: Das Verschieben der Medien auf eine Netzwerkfreigabe scheitert nicht mehr an Dateizeitstempeln, ein fehlgeschlagenes Verschieben lässt sich wiederholen, und die neue Aktion **Freigegebenes Volume erneut verbinden** verbindet deine Medien nach einer Wiederherstellung von Castopod und seinem Volume wieder.`,
    pl_PL: `Sam Castopod pozostaje w wersji 1.15.7.

- **Przechowywanie mediów** może teraz trzymać media w woluminie współdzielonym: folderze na serwerze, podłączonym dysku lub udziale sieciowym, bez innej usługi. Udostępnij wolumin usłudze Castopod z dostępem Odczyt/zapis na stronie **Woluminy współdzielone** usługi Castopod, zrób kopię zapasową Castopod i wybierz go w **Przechowywanie mediów**. Trzymaj dysk lub udział podłączony: gdy jest niedostępny, Castopod zatrzymuje się z komunikatem i uruchamia ponownie, gdy wróci.
- Bezpieczniejsze woluminy współdzielone po przeglądzie Start9: przenoszenie mediów na udział sieciowy nie kończy się już błędem z powodu znaczników czasu plików, nieudane przeniesienie można ponowić, a nowa akcja **Podłącz ponownie wolumin współdzielony** przywraca dostęp do mediów po odtworzeniu Castopod i jego woluminu.`,
    fr_FR: `Castopod reste en version 1.15.7.

- **Stockage des médias** peut désormais conserver vos médias dans un volume partagé : un dossier du serveur, un disque connecté ou un partage réseau, sans autre service. Accordez le volume à Castopod avec l'accès Lecture/écriture sur la page **Volumes partagés** de Castopod, sauvegardez Castopod, puis choisissez-le dans **Stockage des médias**. Gardez le disque ou le partage connecté : tant qu'il est hors ligne, Castopod s'arrête avec un message et redémarre dès son retour.
- Volumes partagés plus sûrs, après la revue de Start9 : déplacer les médias vers un partage réseau n'échoue plus à cause des horodatages des fichiers, un déplacement échoué peut être relancé, et la nouvelle action **Rattacher un volume partagé** reconnecte vos médias après la restauration de Castopod et de son volume.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

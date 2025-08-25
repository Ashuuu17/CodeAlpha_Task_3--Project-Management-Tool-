export default function setupSockets(io) {
  io.on('connection', (socket) => {
    console.log('Socket connected', socket.id);

    socket.on('joinProject', (projectId) => {
      socket.join(`project:${projectId}`);
    });

    socket.on('leaveProject', (projectId) => {
      socket.leave(`project:${projectId}`);
    });

    socket.on('disconnect', () => {
      // cleanup if needed
    });
  });
}

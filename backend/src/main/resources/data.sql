insert into messages (id, title, body, category, created_at) values
    (1, 'Feature-first packages', 'The backend keeps controller, service, repository, entity, and dto classes together inside the message feature.', 'backend', DATEADD('MINUTE', -20, CURRENT_TIMESTAMP)),
    (2, 'Frontend state stays in the page', 'The Next.js routes fetch through a service module and keep their own loading, error, and form state locally.', 'frontend', DATEADD('MINUTE', -10, CURRENT_TIMESTAMP)),
    (3, 'Separate runtimes communicate over HTTP', 'Run Next.js on port 3000 and Spring Boot on port 8080, then let the browser call the backend API directly.', 'integration', CURRENT_TIMESTAMP);

alter table messages alter column id restart with 4;

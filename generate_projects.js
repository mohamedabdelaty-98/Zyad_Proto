const fs = require('fs');
const path = require('path');

const workDir = './work';
const outputFile = './JS/projects.js';

function getProjects() {
    const projects = [];
    if (!fs.existsSync(workDir)) return projects;

    const items = fs.readdirSync(workDir, { withFileTypes: true });
    
    for (const item of items) {
        if (item.isDirectory()) {
            const projectName = item.name;
            const projectPath = path.join(workDir, projectName);
            const project = {
                id: projectName.replace(/[^a-zA-Z0-9]/g, '').toLowerCase(),
                name: projectName,
                thumbnail: '',
                images: []
            };

            // Check for subdirectories (rooms) or images directly
            const subItems = fs.readdirSync(projectPath, { withFileTypes: true });
            
            let firstImage = null;

            // Sort to ensure consistent order or prioritize numbered files like 1.jpg
            subItems.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

            for (const sub of subItems) {
                if (sub.isDirectory()) {
                    // Room
                    const roomName = sub.name;
                    const roomPath = path.join(projectPath, roomName);
                    const roomImages = fs.readdirSync(roomPath)
                        .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
                        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
                    
                    roomImages.forEach(img => {
                        const imgPath = `./work/${projectName}/${roomName}/${img}`;
                        project.images.push({
                            room: roomName,
                            src: imgPath
                        });
                        if (!firstImage) firstImage = imgPath;
                    });
                } else if (/\.(jpg|jpeg|png)$/i.test(sub.name)) {
                    // Direct image
                    const imgPath = `./work/${projectName}/${sub.name}`;
                    project.images.push({
                        room: 'General',
                        src: imgPath
                    });
                    if (!firstImage) firstImage = imgPath;
                }
            }
            
            project.thumbnail = firstImage || '';
            if (project.images.length > 0) {
                projects.push(project);
            }
        }
    }
    return projects;
}

const allProjects = getProjects();
const fileContent = `const projects = ${JSON.stringify(allProjects, null, 2)};`;

fs.writeFileSync(outputFile, fileContent);
console.log(`Generated ${allProjects.length} projects in ${outputFile}`);

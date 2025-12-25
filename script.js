
        // Dados das músicas por ano (exemplos representativos)
        const timelineData = [
            { year: 1965, song: "Like a Rolling Stone", artist: "Bob Dylan", description: "Considerada uma das maiores músicas de todos os tempos, revolucionou o rock com sua letra poética e atitude." },
            { year: 1977, song: "Bohemian Rhapsody", artist: "Queen", description: "Uma obra-prima épica que desafiou as convenções da música pop com sua estrutura operística inovadora." },
            { year: 1982, song: "Billie Jean", artist: "Michael Jackson", description: "A música que consolidou Michael Jackson como o Rei do Pop e revolucionou os videoclipes." },
            { year: 1991, song: "Smells Like Teen Spirit", artist: "Nirvana", description: "O hino do movimento grunge que definiu uma geração e mudou o cenário musical dos anos 90." },
            { year: 1999, song: "...Baby One More Time", artist: "Britney Spears", description: "A música que lançou Britney Spears ao estrelato e se tornou um marco da música pop adolescente." },
            { year: 2004, song: "Hey Ya!", artist: "OutKast", description: "Uma fusão inovadora de funk, hip-hop e pop que se tornou um sucesso global e um clássico instantâneo." },
            { year: 2008, song: "Single Ladies (Put a Ring on It)", artist: "Beyoncé", description: "Um hino empoderador com coreografia icônica que se tornou um fenômeno cultural." },
            { year: 2012, song: "Somebody That I Used to Know", artist: "Gotye feat. Kimbra", description: "Uma balada indie-pop que dominou as paradas mundiais com sua melodia cativante e letra emocional." },
            { year: 2017, song: "Despacito", artist: "Luis Fonsi feat. Daddy Yankee", description: "A música em espanhol que quebrou recordes globais e popularizou o reggaeton internacionalmente." },
            { year: 2020, song: "Blinding Lights", artist: "The Weeknd", description: "Um retorno aos sintetizadores dos anos 80 que se tornou um dos maiores sucessos da década." },
            { year: 2023, song: "Flowers", artist: "Miley Cyrus", description: "Um hino de autoempoderamento que quebrou recordes de streaming e dominou as paradas globais." },
            { year: 2025, song: "Harmony of Tomorrow", artist: "Neo Sound Collective", description: "Uma fusão experimental de inteligência artificial e talento humano que define a nova era musical." }
        ];

        // Dados das décadas
        const decadesData = [
            { decade: "1960s", songs: [
                { name: "Like a Rolling Stone", year: 1965 },
                { name: "Yesterday", year: 1965 },
                { name: "I Want to Hold Your Hand", year: 1963 },
                { name: "Respect", year: 1967 }
            ]},
            { decade: "1970s", songs: [
                { name: "Bohemian Rhapsody", year: 1975 },
                { name: "Stayin' Alive", year: 1977 },
                { name: "Imagine", year: 1971 },
                { name: "Hotel California", year: 1976 }
            ]},
            { decade: "1980s", songs: [
                { name: "Billie Jean", year: 1982 },
                { name: "Like a Virgin", year: 1984 },
                { name: "Sweet Child o' Mine", year: 1987 },
                { name: "Take On Me", year: 1985 }
            ]},
            { decade: "1990s", songs: [
                { name: "Smells Like Teen Spirit", year: 1991 },
                { name: "Wonderwall", year: 1995 },
                { name: "...Baby One More Time", year: 1998 },
                { name: "I Will Always Love You", year: 1992 }
            ]},
            { decade: "2000s", songs: [
                { name: "Hey Ya!", year: 2003 },
                { name: "Crazy in Love", year: 2003 },
                { name: "Umbrella", year: 2007 },
                { name: "Poker Face", year: 2008 }
            ]},
            { decade: "2010s", songs: [
                { name: "Rolling in the Deep", year: 2010 },
                { name: "Uptown Funk", year: 2014 },
                { name: "Shape of You", year: 2017 },
                { name: "Old Town Road", year: 2019 }
            ]},
            { decade: "2020s", songs: [
                { name: "Blinding Lights", year: 2020 },
                { name: "Drivers License", year: 2021 },
                { name: "Flowers", year: 2023 },
                { name: "Harmony of Tomorrow", year: 2025 }
            ]}
        ];

        // Função para criar os itens da timeline
        function createTimelineItems() {
            const timelineContainer = document.getElementById('timeline-container');
            
            timelineData.forEach((item, index) => {
                const timelineItem = document.createElement('div');
                timelineItem.className = 'timeline-item';
                
                const content = `
                    <div class="timeline-content">
                        <div class="year">${item.year}</div>
                        <h3 class="song-title">${item.song}</h3>
                        <div class="artist"><i class="fas fa-user"></i> ${item.artist}</div>
                        <p class="song-description">${item.description}</p>
                        <a href="#" class="listen-btn"><i class="fas fa-play-circle"></i> Ouvir Música</a>
                    </div>
                `;
                
                timelineItem.innerHTML = content;
                timelineContainer.appendChild(timelineItem);
            });
        }

        // Função para criar os cards das décadas
        function createDecadeCards() {
            const decadesGrid = document.getElementById('decades-grid');
            
            decadesData.forEach(decade => {
                const decadeCard = document.createElement('div');
                decadeCard.className = 'decade-card';
                
                let songsList = '';
                decade.songs.forEach(song => {
                    songsList += `
                        <li>
                            <span class="song-name">${song.name}</span>
                            <span class="song-year">${song.year}</span>
                        </li>
                    `;
                });
                
                const content = `
                    <div class="decade-header">
                        <h3>${decade.decade}</h3>
                    </div>
                    <div class="decade-songs">
                        <ul>${songsList}</ul>
                    </div>
                `;
                
                decadeCard.innerHTML = content;
                decadesGrid.appendChild(decadeCard);
            });
        }

        // Função para esconder/mostrar o header ao rolar
        let lastScrollTop = 0;
        const header = document.getElementById('main-header');
        const backToTopBtn = document.getElementById('back-to-top');

        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Esconder/mostrar o header
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Rolando para baixo
                header.classList.add('hidden');
            } else {
                // Rolando para cima
                header.classList.remove('hidden');
            }
            
            // Mostrar/esconder botão de voltar ao topo
            if (scrollTop > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
            
            lastScrollTop = scrollTop;
        });

        // Suavizar a rolagem para links âncora
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Adicionar efeito de hover nos cards da timeline
        document.addEventListener('DOMContentLoaded', function() {
            createTimelineItems();
            createDecadeCards();
            
            // Adicionar efeito de clique nos botões "Ouvir Música"
            document.querySelectorAll('.listen-btn').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    alert('Funcionalidade de reprodução seria implementada aqui. Em um site real, isso abriria um player de música ou link para o Spotify/YouTube.');
                });
            });
            
            // Adicionar data de copyright atualizada
            document.querySelector('.copyright').innerHTML = `&copy; ${new Date().getFullYear()} Timeline Musical. Todos os direitos reservados. Este site é para fins educativos e culturais.`;
        });

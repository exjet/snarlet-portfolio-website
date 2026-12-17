AOS.init();
/* Project Cards */

const projectcards = document.querySelector(".projectcards");

// Array of object for projects
const projects = [
  {
    title: "Animation Demo Reel",
    cardImage: "assets/images/project-page/Demo-Reel-thumbnail.jpg",
    images: ["assets/images/project-page/Demo-Reel-fixed.mp4"],
    description: "A showcase of animation work featuring various projects and techniques.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Abstract 3D Scenes",
    cardImage: "assets/images/project-page/Scene 3.jpg",
    images: [
      "assets/images/project-page/Scene 1.jpg",
      "assets/images/project-page/Scene 2 .jpg",
      "assets/images/project-page/Scene 3.jpg",
      "assets/images/project-page/Scene 4.jpg",
      "assets/images/project-page/Scene 5.jpg"
    ],
    description: "A collection of abstract 3D renders arranged into a scene.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Alien Chicken Illustration",
    cardImage: "assets/images/project-page/Alien chicken with cupcake.png",
    images: ["assets/images/project-page/Alien chicken with cupcake.png"],
    description: "A creature design of an alien chicken holding a cupcake.",
    tagimg: "https://image.flaticon.com/icons/png/512/643/643350.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Banana Magic",
    cardImage: "assets/images/project-page/Banana Magic.png",
    images: ["assets/images/project-page/Banana Magic.png"],
    description: "A character illustration of a dancing banana lady in cowboy boots, surrounded by sparkles and floating banana friends.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Bean Character Illustration",
    cardImage: "assets/images/project-page/Bean dude in space.png",
    images: ["assets/images/project-page/Bean dude in space.png"],
    description: "An illustration of a bean character in space, surrounded by beans.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Bird Man",
    cardImage: "assets/images/project-page/Bird man.png",
    images: ["assets/images/project-page/Bird man.png"],
    description: "A character design of a bird man in a dramatic pose.",
    tagimg: "https://miro.medium.com/max/2800/0*U2DmhXYumRyXH6X1.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Chicken Illustration",
    cardImage: "assets/images/project-page/chicken illustration.png",
    images: ["assets/images/project-page/chicken illustration.png"],
    description: "A cartoon illustration of a chicken nesting.",
    tagimg:
      "data:image/png;base64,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",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Coffee Cat Illustration",
    cardImage: "assets/images/project-page/Latte Cat.png",
    images: ["assets/images/project-page/Latte Cat.png"],
    description: "An illustration of a cat made out of frothed milk coming out of a coffee cup.",
    tagimg: "https://miro.medium.com/max/816/1*mn6bOs7s6Qbao15PMNRyOA.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Cupcake Logo Design",
    cardImage: "assets/images/project-page/Moms_Cupcake_Logo.png",
    images: ["assets/images/project-page/Moms_Cupcake_Logo.png"],
    description: "An illustrated logo design for a home bakery.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Hybrid Creature Drawing",
    cardImage: "assets/images/project-page/Hybrid creature drawing.jpg",
    images: ["assets/images/project-page/Hybrid creature drawing.jpg"],
    description: "An ink and pencil drawing experiment to create a hybrid creature from a gecko, cat, and dragon.",
    tagimg:
      "data:image/png;base64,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",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "I Am Dissolving Comic",
    cardImage: "assets/images/project-page/I am dissolving - hot chocolate comic.png",
    images: ["assets/images/project-page/I am dissolving - hot chocolate comic.png"],
    description: "A single-panel comic of a marshmallow slowly sinking into a pink mug of hot chocolate.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "I Crave Nutrients Comic",
    cardImage: "assets/images/project-page/I crave nutrients - cat comic.png",
    images: ["assets/images/project-page/I crave nutrients - cat comic.png"],
    description: "A single-panel comic of a round orange cat with a very hungry stare.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Illustration of Coffee Character Drinking Coffee",
    cardImage: "assets/images/project-page/Coffee-cannibalism.png",
    images: ["assets/images/project-page/Coffee-cannibalism.png"],
    description: "A cartoon illustration of two coffee cup characters. One of them is drinking coffee while the other watches in horror.",
    tagimg:
      "https://camo.githubusercontent.com/888e388801f947dec7c3d843942c277af25fe2b1aed1821542c4e711f210312a/68747470733a2f2f75706c6f61642e77696b696d656469612e6f72672f77696b6970656469612f636f6d6d6f6e732f7468756d622f632f63332f507974686f6e2d6c6f676f2d6e6f746578742e7376672f37363870782d507974686f6e2d6c6f676f2d6e6f746578742e7376672e706e67",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "In Order to Survive I Must Cocoon Myself Comic",
    cardImage: "assets/images/project-page/In order to survive I must cocoon myself - bird comic.png",
    images: ["assets/images/project-page/In order to survive I must cocoon myself - bird comic.png"],
    description: "A single-panel comic of a grumpy bird bundled up in an oversized puffer jacket in the snow.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Lipstick Character Design",
    cardImage: "assets/images/project-page/Lipstick character.png",
    images: ["assets/images/project-page/Lipstick character.png"],
    description: "A character design of a lipstick tube with big eyes and bright red lips.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Martin the Banana Man Character Design",
    cardImage: "assets/images/project-page/Martin the banana man character design.png",
    images: ["assets/images/project-page/Martin the banana man character design.png"],
    description: "A character design of a banana man named Martin.",
    tagimg:
      "https://camo.githubusercontent.com/888e388801f947dec7c3d843942c277af25fe2b1aed1821542c4e711f210312a/68747470733a2f2f75706c6f61642e77696b696d656469612e6f72672f77696b6970656469612f636f6d6d6f6e732f7468756d622f632f63332f507974686f6e2d6c6f676f2d6e6f746578742e7376672f37363870782d507974686f6e2d6c6f676f2d6e6f746578742e7376672e706e67",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Portrait of Barry the Parakeet",
    cardImage: "assets/images/project-page/Drawing of Barry the parakeet.png",
    images: ["assets/images/project-page/Drawing of Barry the parakeet.png"],
    description: "An illustrated portrait of a parakeet named Barry.",
    tagimg:
      "https://cdn-images-1.medium.com/max/1200/1*iDQvKoz7gGHc6YXqvqWWZQ.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Royalston Kneads Logo Design",
    cardImage: "assets/images/project-page/Royalston Kneads Logo.png",
    images: ["assets/images/project-page/Royalston Kneads Logo.png"],
    description: "An illustrated logo design for a cottage kitchen called Royalston Kneads.",
    tagimg:
      "https://camo.githubusercontent.com/888e388801f947dec7c3d843942c277af25fe2b1aed1821542c4e711f210312a/68747470733a2f2f75706c6f61642e77696b696d656469612e6f72672f77696b6970656469612f636f6d6d6f6e732f7468756d622f632f63332f507974686f6e2d6c6f676f2d6e6f746578742e7376672f37363870782d507974686f6e2d6c6f676f2d6e6f746578742e7376672e706e67",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Stipple Frog Drawing",
    cardImage: "assets/images/project-page/Frog stipple drawing.jpg",
    images: ["assets/images/project-page/Frog stipple drawing.jpg"],
    description: "A drawing of a frog made up of tiny marks instead of lines. The marks are the Greek symbol for the letter 'f.'",
    tagimg:
      "https://image.flaticon.com/icons/png/512/643/643350.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "The Chicken House",
    cardImage: "assets/images/project-page/The Chicken House thumbnail.jpg",
    images: ["assets/images/project-page/The Chicken House - live action narrated short.mp4"],
    description: "A narrated live action short taking a look inside the chicken house, featuring the guinea fowl who live there.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "The Pumpkin Donuts Are Gone Comic",
    cardImage: "assets/images/project-page/The pumpkin donuts are gone - frog comic.png",
    images: ["assets/images/project-page/The pumpkin donuts are gone - frog comic.png"],
    description: "A single-panel comic of a frog who has just received some very bad news.",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "When Chickens Ruled the Earth",
    cardImage: "assets/images/project-page/When Chickens Ruled the Earth thumbnail.jpg",
    images: ["assets/images/project-page/When Chickens Ruled the Earth - live action short.mp4"],
    description: "A live action short filmed from a chicken's-eye view, imagining a world where chickens rule the earth.",
    youtubeLink: "https://www.youtube.com/watch?v=VSMMWaFyDmE",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: false,
  },
  {
    title: "Banana Man Walk Cycle Animation",
    cardImage: "assets/images/project-page/Martin walk cycle thumbnail.jpg",
    images: ["assets/images/project-page/Martin walk cycle - walk cycle and parallaxing background exercise.mp4"],
    description: "A walk cycle with a parallaxing background. I designed a banana man character and animated a walk cycle of him walking through a space station.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Bubble Tea with Stars Looping Animation",
    cardImage: "assets/images/project-page/Starry boba tea thumbnail.jpg",
    images: ["assets/images/project-page/Starry boba tea  3D animated loop.mp4"],
    description: "A 3D animated loop, featuring a floating bubble tea drink with stars instead of tapioca pearls.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Furby Story Animation",
    cardImage: "assets/images/project-page/Furby Story thumbnail.jpg",
    images: ["assets/images/project-page/Furby Story - motion graphic animated story.mp4"],
    description: "A motion graphics animation where I recount my experience getting a Furby as a kid.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Jeff and the Moon Have Tea",
    cardImage: "assets/images/project-page/Jeff and the Moon Have Tea thumbnail.jpg",
    images: [
      "assets/images/project-page/Jeff and the Moon Have Tea - stop motion animated short.mov",
      "assets/images/project-page/Jeff and the Moon Have Tea storyboards.pdf",
      "assets/images/project-page/Jeff and the Moon Have Tea behind the scenes.pdf"
    ],
    description: "A stop motion animated short showing Jeff and the Moon's tea party.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Magnet Dance",
    cardImage: "assets/images/project-page/Magnet Dance thumbnail.jpg",
    images: ["assets/images/project-page/Magnet Dance - Stop motion found object animated short.mp4"],
    description: "A stop motion animated short about two magnets dancing together.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Peanut vs. Pancake",
    cardImage: "assets/images/project-page/Peanut vs Pancake thumbnail.jpg",
    images: ["assets/images/project-page/Peanut vs Pancake - 2D animated thesis short.mp4"],
    description: "My 2D animated thesis short following a young bird with big dreams, starring her hero, the Golden Eagle.",
    youtubeLink: "https://www.youtube.com/watch?v=rGl_MRuM16o",
    tagimg: "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Steve Animated Short",
    cardImage: "assets/images/project-page/Steve animated short thumbnail.jpg",
    images: ["assets/images/project-page/Steve - animated short.MOV"],
    description: "A 2D animated short about two bounty hunters who are after the same target named Steve.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
  {
    title: "Transforming Ball Morph Animation",
    cardImage: "assets/images/project-page/Transforming ball thumbnail.jpg",
    images: ["assets/images/project-page/Transforming ball - morphing animation exercise.mp4"],
    description: "An animation exercise featuring a ball that morphs into two different characters before transforming back into a ball.",
    tagimg:
      "https://cdn.iconscout.com/icon/free/png-512/react-1-282599.png",
    Previewlink: "",
    Githublink: "",
    isAnimated: true,
  },
];

// Filter state
let currentFilter = 'all';

// function for rendering project cards data
const showCards = (filter = 'all') => {
  currentFilter = filter;
  let output = "";
  let filteredProjects = projects;

  // Apply filter
  if (filter === 'animated') {
    filteredProjects = projects.filter(project => project.isAnimated === true);
  } else if (filter === 'non-animated') {
    filteredProjects = projects.filter(project => project.isAnimated === false);
  }

  filteredProjects.forEach(({ title, cardImage, images, Previewlink, Githublink }, index) => {
    // Find the original index in the projects array for proper gallery opening
    const originalIndex = projects.findIndex(p => p.title === title);
    output += `
        <div class="column skill-card card" style="margin: 15px"data-aos="zoom-in-up" data-aos-easing="linear" data-aos-delay="300" data-aos-duration="600" >
          <div class="wrapper" style="background: url('${cardImage}') center / cover no-repeat; cursor: pointer;" onclick="openImageGallery(${originalIndex});">
            <div class="header">
            </div>
            <div class="data">
              <div class="content">
              <div class="title-div">
                <h1 class="title"><a href="#" onclick="return false;">${title}</a></h1>
                </div>
            <ul class="menu-content"><br>
                  <li><a href="#" onclick="event.stopPropagation(); openImageGallery(${originalIndex}); return false;" class="social-icon"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" viewBox="0 0 30 28" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-monitor"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg></a></li>
                  <li><a href="${Githublink}" class="social-icon" onclick="event.stopPropagation();"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" viewBox="0 0 30 28" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-github"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>`;
  });
  projectcards.innerHTML = output;
};

// Filter button handlers
function filterProjects(filterType) {
  // Update active button state
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');

  // Show filtered projects
  showCards(filterType);
}

document.addEventListener("DOMContentLoaded", showCards);

// Image gallery modal functionality
let currentImageIndex = 0;
let currentProjectImages = [];
let currentProjectDescription = '';

function openImageGallery(projectIndex) {
  const project = projects[projectIndex];
  currentProjectImages = project.images || [project.cardImage];
  currentProjectDescription = project.description || '';
  currentImageIndex = 0;

  const modal = document.getElementById('imageGalleryModal');
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';

  // Update description
  const descriptionElement = document.getElementById('projectDescription');
  if (descriptionElement) {
    descriptionElement.textContent = currentProjectDescription;
  }

  // Show a link to the full-quality YouTube upload, if the project has one
  const youtubeElement = document.getElementById('projectYoutubeLink');
  if (youtubeElement) {
    if (project.youtubeLink) {
      youtubeElement.href = project.youtubeLink;
      youtubeElement.style.display = 'inline-block';
    } else {
      youtubeElement.removeAttribute('href');
      youtubeElement.style.display = 'none';
    }
  }

  showImage(currentImageIndex);
}

function closeImageGallery() {
  const modal = document.getElementById('imageGalleryModal');
  const videoElement = document.getElementById('galleryVideo');

  // Stop video playback
  if (videoElement && videoElement.src) {
    videoElement.pause();
    videoElement.currentTime = 0;
  }

  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

async function renderPDFReversed(pdfPath) {
  const pdfContainer = document.getElementById('pdfCanvas');
  pdfContainer.innerHTML = ''; // Clear previous content

  try {
    const loadingTask = pdfjsLib.getDocument(pdfPath);
    const pdf = await loadingTask.promise;
    const numPages = pdf.numPages;

    // Render pages in reverse order
    for (let pageNum = numPages; pageNum >= 1; pageNum--) {
      const page = await pdf.getPage(pageNum);
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');

      // Calculate viewport with scale
      const viewport = page.getViewport({ scale: 1.5 });
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      // Render the page
      await page.render({
        canvasContext: context,
        viewport: viewport
      }).promise;

      pdfContainer.appendChild(canvas);
    }
  } catch (error) {
    console.error('Error loading PDF:', error);
    pdfContainer.innerHTML = '<p style="color: white; padding: 20px;">Error loading PDF</p>';
  }
}

function showImage(index) {
  const imgElement = document.getElementById('galleryImage');
  const videoElement = document.getElementById('galleryVideo');
  const pdfContainer = document.getElementById('galleryPDFContainer');
  const counter = document.getElementById('imageCounter');
  const mediaPath = currentProjectImages[index];

  // Check if the file is a video, PDF, or MOV
  const isVideo = mediaPath.match(/\.(mp4|webm|ogg|mov)$/i);
  const isPDF = mediaPath.match(/\.pdf$/i);

  if (isVideo) {
    // Show video, hide image and PDF
    imgElement.style.display = 'none';
    pdfContainer.style.display = 'none';
    videoElement.style.display = 'block';
    videoElement.src = mediaPath;
    videoElement.load();
  } else if (isPDF) {
    // Show PDF, hide image and video
    imgElement.style.display = 'none';
    videoElement.style.display = 'none';
    pdfContainer.style.display = 'block';
    renderPDFReversed(mediaPath);
  } else {
    // Show image, hide video and PDF
    videoElement.style.display = 'none';
    pdfContainer.style.display = 'none';
    imgElement.style.display = 'block';
    imgElement.src = mediaPath;
  }

  counter.textContent = `${index + 1} / ${currentProjectImages.length}`;

  // Show/hide navigation buttons
  document.getElementById('prevBtn').style.display = currentProjectImages.length > 1 ? 'block' : 'none';
  document.getElementById('nextBtn').style.display = currentProjectImages.length > 1 ? 'block' : 'none';
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
  showImage(currentImageIndex);
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % currentProjectImages.length;
  showImage(currentImageIndex);
}

// Close modal when clicking outside the image
window.onclick = function(event) {
  const modal = document.getElementById('imageGalleryModal');
  if (event.target == modal) {
    closeImageGallery();
  }
}

function myFunction() {
  // Declare variables
  var input, button, i, skillcard, card, title;
  input = document.getElementById("myInput").value;
  input = input.toUpperCase();
  skillcard = document.getElementsByClassName("skill-card");
  card = document.getElementsByClassName("card");
  title = document.getElementsByClassName("title");

  // Loop through all list items, and hide those who don't match the search query
  for (i = 0; i < button.length; i++) {
    if (
      button[i].innerHTML.toUpperCase().includes(input) ||
      title[i].innerHTML.toUpperCase().includes(input)
    ) {
      skillcard[i].style.display = "";
      card[i].style.display = "";
    } else {
      skillcard[i].style.display = "none";
      card[i].style.display = "none";
    }
  }
}

# 📃 Publications

<div class="nav-links">
  <a href="./intro.html">About Me</a>
  <a href="./publications.html">Publications</a>
  <a href="./course_notes/my-teaching-philosophy.html">My Teaching</a>
  <a class="nav-resume" href="/resume.html" target="_blank" rel="noopener noreferrer">Resume</a>
</div>

___

<span class="corresponding">*</span> Corresponding Author(s). &nbsp;&nbsp; <span class="corresponding">&dagger;</span> Equal Contribution.
Also on [Google Scholar](https://scholar.google.com/citations?user=20vLrzMAAAAJ) and [DBLP](https://dblp.org/pid/359/4220.html).

<!-- Research atlas + filter chips (drawn by _static/pub-map.js).
     Areas: one chip each, with data-color, data-short (the map label) and
     data-desc (shown when the area is chosen). data-anchor="center" puts an
     area in the middle; the others go round a ring in chip order, with the
     gap between the first and last at the top. data-label="inside" puts the
     area's name inside its cloud instead of just outside; data-label-gap
     (map units, default 5) moves an outside name nearer or further from its
     cloud. data-thesis adds a badge
     ("PhD Thesis") to that area's description in the panel.
     Institutions: clicking a logo shows that collaboration's papers;
     data-note is an optional line under its name.
     The research story below is what the right-hand panel shows by default;
     any data-topic inside it becomes a coloured tag that filters the map.
     Papers list their areas in data-topics and institutions in data-orgs. -->
<div id="pub-atlas" class="pub-atlas">
  <div class="pm-grid">
    <div id="pub-map" class="pub-map">
      <div class="pm-map-head">Reliable and Trustworthy AI</div>
      <div class="pm-map-foot">
        <div class="pm-legend" aria-hidden="true">
          <span><span class="pm-key pm-key-first"></span>First author</span>
          <span><span class="pm-key pm-key-co"></span>Co-author</span>
          <span><span class="pm-key pm-key-review"></span>Under review</span>
        </div>
        <button type="button" id="pub-reset" class="pm-reset" title="Show all papers">&#8634; Reset</button>
      </div>
    </div>
    <aside id="pub-detail" class="pm-detail" aria-label="Research story and selected paper" aria-live="polite">
      <div class="pm-detail-head">Research story</div>
      <div class="pm-detail-body">
        <ol class="pm-story">
          <li>
            <span class="pm-story-when">Now</span>
            <span class="pm-story-tags"><button type="button" data-topic="provenance">Provenance</button><span class="pm-x">&times;</span><button type="button" data-topic="multimodal">Multimodal AI</button></span>
            <span class="pm-story-tags"><button type="button" data-topic="reliability">Reliability</button><span class="pm-x">&times;</span><button type="button" data-topic="multimodal">Multimodal AI</button></span>
            <p>Taking provenance and reliability from my PhD work on diffusion models into multimodal AI.</p>
          </li>
          <li>
            <span class="pm-story-when">PhD thesis</span>
            <span class="pm-story-tags"><button type="button" data-topic="diffusion">Diffusion Models</button></span>
            <p><a href="https://slides.com/naresh-devula/phd-dissertation-slides">Controlling diffusion models</a> during generation, for provenance, interpretability and reliability.</p>
          </li>
          <li>
            <span class="pm-story-when">MS thesis</span>
            <span class="pm-story-tags"><button type="button" data-topic="multimodal">Multimodal Learning</button></span>
            <p>Emotion recognition in conversations, from text, audio and video together.</p>
          </li>
        </ol>
        <p class="pm-note">Click a dot or a logo to explore.</p>
      </div>
    </aside>
  </div>
  <div class="pm-foot">
    <span class="pm-foot-label">Collaborations</span>
    <ul id="pub-orgs" class="pm-orgs" aria-label="Collaborating institutions">
      <li data-org="adobe" data-name="Adobe Research" data-note="Research Scientist Intern, May 2026 to Nov 2026"><button type="button"><img src="figures/images/orgs/adobe.png" alt="">Adobe</button></li>
      <li data-org="nvidia" data-name="NVIDIA"><button type="button"><img src="figures/images/orgs/nvidia.png" alt="">NVIDIA</button></li>
      <li data-org="ub" data-name="University at Buffalo" data-note="PhD candidate, Computer Science and Engineering"><button type="button"><img src="figures/images/orgs/ub.png" alt="">UB</button></li>
      <li data-org="jhu" data-name="Johns Hopkins University"><button type="button"><img src="figures/images/orgs/jhu.png" alt="">JHU</button></li>
      <li data-org="asu" data-name="Arizona State University"><button type="button"><img src="figures/images/orgs/asu.png" alt="">ASU</button></li>
      <li data-org="umbc" data-name="UMBC"><button type="button"><img src="figures/images/orgs/umbc.png" alt="">UMBC</button></li>
    </ul>
  </div>
</div>
<div id="pub-topics" class="pub-topics" data-default="all">
  <button type="button" data-topic="all">All</button>
  <button type="button" data-topic="first">First author</button>
  <button type="button" data-topic="diffusion" data-color="#FAB005" data-short="Diffusion Models" data-anchor="center" data-label="inside" data-thesis="PhD Thesis"
          data-desc="Controlling diffusion models while they generate: the subject of my PhD thesis, and the thread that connects most of the areas around it.">Diffusion Models &amp; Generative Control</button>
  <button type="button" data-topic="provenance" data-color="#4C6EF5" data-short="Provenance &amp; Safety" data-label-gap="16"
          data-desc="Watermarking generated content and protecting images from unauthorized use by generative models.">AI Provenance &amp; AI Safety</button>
  <button type="button" data-topic="interpret" data-color="#AE3EC9" data-short="Interpretability" data-label-gap="-4"
          data-desc="Making what a generative model has learned readable, and easier to edit.">Interpretability</button>
  <button type="button" data-topic="continual" data-color="#E64980" data-short="Continual Learning"
          data-desc="Teaching personalized diffusion models new concepts without forgetting the old ones.">Continual Learning</button>
  <button type="button" data-topic="reliability" data-color="#82C91E" data-short="Reliability"
          data-desc="Detecting and reducing hallucinations in generative and multimodal models.">Reliability &amp; Reasoning</button>
  <button type="button" data-topic="multimodal" data-color="#15AABF" data-short="Multimodal AI" data-label="inside" data-thesis="MS Thesis"
          data-desc="Learning from text, audio and video together: the subject of my MS thesis, and now the setting for my work on provenance and reliability.">Multimodal Learning</button>
</div>



<div class="paper-entry" data-status="review" data-role="First author" data-topics="provenance multimodal" data-orgs="adobe ub">
  <div class="thumbnail thumb-pending" aria-hidden="true">Under review</div>
  <div class="paper-content">
    <div class="paper-title">Joint watermarking of audio and video streams</div>
    <div class="paper-authors">First author</div>
  </div>
</div>

<div class="paper-entry" data-status="review" data-role="First author" data-topics="provenance diffusion" data-orgs="nvidia ub">
  <div class="thumbnail thumb-pending" aria-hidden="true">Under review</div>
  <div class="paper-content">
    <div class="paper-title">Tamper-resistant watermarks for AI-generated video</div>
    <div class="paper-authors">First author</div>
  </div>
</div>

<div class="paper-entry" data-status="review" data-role="Co-author" data-topics="provenance diffusion" data-orgs="jhu adobe ub">
  <div class="thumbnail thumb-pending" aria-hidden="true">Under review</div>
  <div class="paper-content">
    <div class="paper-title">Concept-level provenance for image and video generation</div>
    <div class="paper-authors">Co-author</div>
  </div>
</div>

<div class="paper-entry" data-status="review" data-role="Co-author" data-topics="multimodal reliability" data-orgs="ub">
  <div class="thumbnail thumb-pending" aria-hidden="true">Under review</div>
  <div class="paper-content">
    <div class="paper-title">Adaptive re-examination for multimodal LLMs on medical images</div>
    <div class="paper-authors">Co-author</div>
  </div>
</div>

<div class="paper-entry" data-topics="interpret diffusion" data-orgs="adobe ub"
     data-summary="Improves editability and interpretability of hard prompt inversion in diffusion language models through token-to-token similarity reduction.">
  <img src="figures/publications/cvpr_2026.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://openaccess.thecvf.com/content/CVPR2026/papers/Devulapally_Interpretable_Prompts_made_Edit-Friendly_Token-to-Token_Similarity_Reduction_in_dLLMs_for_CVPR_2026_paper.pdf">
    Interpretable Hard Prompt Inversion made Edit-Friendly via Token-to-Token Similarity Reduction in dLLMs
    </a>
    </div>
    <div class="paper-authors"><b>Naresh Kumar Devulapally</b><span class="corresponding">*</span>, Shruti Agarwal, Vishal Asnani, Vishnu Suresh Lokhande<span class="corresponding">*</span></div>
    <div class="paper-venue"><i>IEEE/CVF Conference on Computer Vision and Pattern Recognition (<b>CVPR 2026</b>)</i></div>
    <div class="paper-links">
      <a href="https://openaccess.thecvf.com/content/CVPR2026/papers/Devulapally_Interpretable_Prompts_made_Edit-Friendly_Token-to-Token_Similarity_Reduction_in_dLLMs_for_CVPR_2026_paper.pdf">Paper</a>
      <a href="https://slides.com/naresh-devula/prompt-inversion-llada">Slides</a>
      <a href="">Code (Soon)</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="continual diffusion" data-orgs="ub"
     data-summary="Continual concept learning for diffusion generators using parent–child hierarchical relationships to reduce forgetting.">
  <img src="figures/publications/arjun_hyperbolic.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://ojs.aaai.org/index.php/AAAI/article/view/37481">
    Forget Less by Learning from Parents Through Hierarchical Relationships
    </a>
    </div>
    <div class="paper-authors">Arjun Ramesh Kaushik<span class="corresponding">*</span>, <b>Naresh Kumar Devulapally</b>, Vishnu Suresh Lokhande, Nalini Ratha, Venugopal Govindaraju</div>
    <div class="paper-venue"><i>The 40th Annual AAAI Conference on Artificial Intelligence (<b>AAAI 2026</b>)</i></div>
    <div class="paper-links">
      <a href="https://ojs.aaai.org/index.php/AAAI/article/view/37481">Paper</a>
      <a href="">Code (Soon)</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="continual diffusion" data-orgs="ub"
     data-summary="Continual personalization of diffusion models through concept consolidation and knowledge transfer.">
  <img src="figures/publications/wacv_26.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://openaccess.thecvf.com/content/WACV2026/html/Kaushik_Forget_Less_by_Learning_Together_through_Concept_Consolidation_WACV_2026_paper.html">
    Forget Less by Learning Together through Concept Consolidation
    </a>
    </div>
    <div class="paper-authors">Arjun Ramesh Kaushik<span class="corresponding">*</span>, <b>Naresh Kumar Devulapally</b>, Vishnu Suresh Lokhande, Nalini Ratha, Venugopal Govindaraju</div>
    <div class="paper-venue"><i>IEEE/CVF Winter Conference on Applications of Computer Vision (<b>WACV 2026</b>)</i></div>
    <div class="paper-links">
      <a href="https://openaccess.thecvf.com/content/WACV2026/html/Kaushik_Forget_Less_by_Learning_Together_through_Concept_Consolidation_WACV_2026_paper.html">Paper</a>
      <a href="">Code (Soon)</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="reliability diffusion" data-orgs="asu ub"
     data-summary="Self-verification and targeted refinement to mitigate hallucinations during diffusion-language-model generation.">
  <img src="figures/publications/colm_26.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://arxiv.org/abs/2604.01624">
    OSCAR: Orchestrated Self-verification and Cross-path Refinement
    </a>
    </div>
    <div class="paper-authors">Yash Shah, Abhijit Chakraborty, <b>Naresh Kumar Devulapally</b>, Vishnu Suresh Lokhande, Vivek Gupta</div>
    <div class="paper-venue"><i>Conference on Language Modeling (<b>CoLM 2026</b>)</i></div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2604.01624">Paper</a>
      <a href="https://arxiv.org/abs/2604.01624">arXiv</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="reliability diffusion" data-orgs="ub"
     data-summary="Inference-time score modulation to improve the reliability of diffusion image generation.">
  <img src="figures/publications/score_control_26.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://arxiv.org/abs/2606.00377">
    Score-Control for Hallucination Reduction in Diffusion Models
    </a>
    </div>
    <div class="paper-authors">Mahesh Bhosale<span class="corresponding">&dagger;</span>, <b>Naresh Kumar Devulapally</b><span class="corresponding">&dagger;</span>, Abdul Wasi, Chau Pham, Vishnu Suresh Lokhande, David Doermann</div>
    <div class="paper-venue"><i><b>Preprint</b>, 2026</i></div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2606.00377">Paper</a>
      <a href="https://arxiv.org/abs/2606.00377">arXiv</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="provenance diffusion" data-orgs="adobe umbc ub"
     data-summary="Protects image content against unauthorized latent-diffusion personalization with trajectory-shifted perturbations.">
  <img src="figures/publications/acm-mm-25.jpeg" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://dl.acm.org/doi/10.1145/3746027.3755112">
    Protecting against Unauthorized Latent Diffusion Personalization through Trajectory Shifted Perturbations
    </a>
    </div>
    <div class="paper-authors"><b>Naresh Kumar Devulapally</b><span class="corresponding">*</span>, Shruti Agarwal, Tejas Gokhale, Vishnu Suresh Lokhande<span class="corresponding">*</span></div>
    <div class="paper-venue"><i>33rd ACM International Conference on Multimedia (<b>ACM MM 2025</b>)</i></div>
    <div class="paper-links">
      <a href="https://dl.acm.org/doi/10.1145/3746027.3755112">Paper</a>
      <a href="https://slides.com/naresh-devula/unlearnable-samples">Slides</a>
      <a href="https://github.com/naresh-devula">Code</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="provenance diffusion" data-orgs="adobe ub"
     data-summary="Uses the text encoder to control object-level watermarking in image generation.">
  <img src="figures/publications/watermarking.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://openaccess.thecvf.com/content/ICCV2025/html/Devulapally_Your_Text_Encoder_Can_Be_An_Object-Level_Watermarking_Controller_ICCV_2025_paper.html">
    Your Text Encoder Can Be An Object-Level Watermarking Controller
    </a>
    </div>
    <div class="paper-authors"><b>Naresh Kumar Devulapally</b><span class="corresponding">*</span>, Mingzhen Huang, Vishal Asnani, Shruti Agarwal, Siwei Lyu, Vishnu Suresh Lokhande<span class="corresponding">*</span></div>
    <div class="paper-venue"><i>IEEE/CVF International Conference on Computer Vision (<b>ICCV 2025</b>)</i></div>
    <div class="paper-links">
      <a href="https://openaccess.thecvf.com/content/ICCV2025/html/Devulapally_Your_Text_Encoder_Can_Be_An_Object-Level_Watermarking_Controller_ICCV_2025_paper.html">Paper</a>
      <a href="https://slides.com/naresh-devula/umbc-talk-watermarking">Slides</a>
      <a href="https://iccv.thecvf.com/media/PosterPDFs/ICCV%202025/1870.png?t=1759981503.377534">Poster</a>
      <a href="https://github.com/naresh-devula">Code</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="multimodal reliability" data-orgs="ub"
     data-summary="Robust multimodal emotion recognition with adaptive fusion and shared representations when input modalities are missing.">
  <img src="figures/publications/icme.jpg" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://arxiv.org/abs/2402.10921">
    Adaptive Missing-Modality Emotion Recognition in Conversations via Joint Embedding Learning
    </a>
    </div>
    <div class="paper-authors"><b>Naresh Kumar Devulapally</b><span class="corresponding">*</span>, Sidharth Anand, Sreyasee Das Bhattacharjee, Junsong Yuan</div>
    <div class="paper-venue"><i>IEEE International Conference on Multimedia and Expo (<b>ICME 2024</b>)</i></div>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2402.10921">Paper</a>
      <a href="https://github.com/neuralnaresh/multimodal-emotion-recognition">Code</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-role="First author" data-topics="multimodal" data-orgs="ub"
     data-summary="Multimodal teacher–peer knowledge distillation for multi-label emotion analysis in conversations.">
  <img src="figures/publications/acm-mm-23.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://dl.acm.org/doi/10.1145/3581783.3612517">
    Multi-label Emotion Analysis in Conversation via Multimodal Knowledge Distillation
    </a>
    </div>
    <div class="paper-authors"><b>Naresh Kumar Devulapally</b><span class="corresponding">&dagger;</span>, Sidharth Anand<span class="corresponding">&dagger;</span>, Sreyasee Das Bhattacharjee, Junsong Yuan</div>
    <div class="paper-venue"><i>31st ACM International Conference on Multimedia (<b>ACM MM 2023</b>)</i></div>
    <div class="paper-links">
      <a href="https://dl.acm.org/doi/10.1145/3581783.3612517">Paper</a>
      <a href="https://github.com/neuralnaresh/multimodal-emotion-recognition">Code</a>
    </div>
  </div>
</div>

<div class="paper-entry" data-topics="multimodal" data-orgs="ub"
     data-summary="Adaptive cross-modal attention and multimodal fusion for speaker emotion recognition in group conversations.">
  <img src="figures/publications/bigmm-23-teaser.png" alt="Paper thumbnail" class="thumbnail">
  <div class="paper-content">
    <div class="paper-title">
    <a href="https://ieeexplore.ieee.org/abstract/document/10411802">
    AMuSE: Adaptive Multimodal Analysis for Speaker Emotion Recognition in Group Conversations
    </a>
    </div>
    <div class="paper-authors"><b>Naresh Kumar Devulapally</b><span class="corresponding">*</span>, Sidharth Anand, Sreyasee Das Bhattacharjee, Junsong Yuan</div>
    <div class="paper-venue"><i>IEEE International Conference on Multimedia Big Data (<b>BigMM 2023</b>)</i></div>
    <div class="paper-links">
      <a href="https://ieeexplore.ieee.org/abstract/document/10411802">Paper</a>
      <a href="https://github.com/neuralnaresh/multimodal-emotion-recognition">Code</a>
    </div>
  </div>
</div>

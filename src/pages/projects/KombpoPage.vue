<template>
  <article class="mx-auto w-full max-w-5xl px-6 py-8 sm:py-24">
    <header class="flex flex-col">
      <h1>{{ project?.title }}</h1>
      <p class="text-sm text-muted-foreground mt-6">{{ project?.year }}</p>
      <div class="grid grid-cols-1 gap-6 mt-6 py-4 border-y sm:grid-cols-4">
        <div>
          <p class="text-xs uppercase">Role</p>
          <p class="text-sm mt-1">{{ project?.role }}</p>
        </div>
        <div>
          <p class="text-xs uppercase">Focus</p>
          <p class="text-sm mt-1">{{ project?.focus }}</p>
        </div>
        <div>
          <p class="text-xs uppercase">Scope</p>
          <p class="text-sm mt-1">{{ project?.scope }}</p>
        </div>
        <div>
          <p class="text-xs uppercase">Tools</p>
          <p class="text-sm mt-1">{{ project?.tools }}</p>
        </div>
      </div>
      <a
        href="https://www.behance.net/gallery/84630005/Kombpo"
        target="_blank"
        class="underline underline-offset-4 flex items-center self-start gap-1 mt-6"
      >
        <span>The project on Behance</span>
        <Icon icon="lucide:arrow-up-right" width="24" height="24" />
      </a>
    </header>
    <div class="blog-article max-w-prose mx-auto mt-16">
      <p>
        Kom[bp]o is an interactive sound installation in which up to twelve
        participants create a constantly evolving musical environment. Using
        iPods connected to headphones, they compose their own sounds, while a
        shared visual canvas and speakers bring everyone's contributions
        together in the room.
      </p>
      <p>
        The project was part of my master's degree and explored the question:
        How can we bring people together to make music, even those without a
        musical background?
      </p>
      <h2>My role</h2>
      <p>
        I was part of a team of five students, responsible for project
        management and development. I set up a Kanban board, created and
        organized tickets, and oversaw the project roadmap. Later on, I
        implemented a consistent communication system throughout the app to keep
        users informed and engaged.
      </p>
      <h2>Ideation</h2>
      <p>
        Drawing on my experience from other projects, I advocated for keeping
        things simple from the beginning. Make one thing, but make it really
        good.
      </p>
      <p>
        After a few ideation sessions, the idea was born. Users create sounds in
        isolation using iPods and headphones, while maintaining an auditory
        connection to the room through speakers and a shared visual canvas. If
        they are happy with what they have created, they release their sound
        into the room. But rather than simply adding another button, we came up
        with the idea of "throwing it".
      </p>
      <h2>Challenges</h2>
      <p>
        Taking a user-centered approach, we focused on a few key questions: How
        do we engage people? How do we keep them engaged? And how do we guide
        users, especially those without a musical background?
      </p>
      <p>
        The installation is tied to a physical location and accommodates up to
        twelve users. When other participants have already thrown their sounds
        into the room, the emerging music becomes the first point of attention.
      </p>
      <p>
        The app itself provides a second point of attention. In idle mode, it
        displays a "pick me up" animation. Imagine the iPods lying on a table in
        the room, inviting people to pick them up and join in.
      </p>
      <p>
        After choosing an emoji to represent themselves and a type of sound to
        create, users enter the sound grid. By simply turning individual items
        on and off, they can create beats.
      </p>
      <p>
        At regular intervals, the app displays a "throw it" prompt, encouraging
        users to release their beats into the room. The room's audio is
        synchronized with the app, allowing users to hear how their creations
        sound alongside the music already playing.
      </p>
      <p>
        This creates an environment in which participants inspire one another.
        Seeing someone throw their sound into the room and hearing something new
        emerge encourages others to join in.
      </p>
      <h2>Reflections</h2>
      <p>
        I enjoyed working with the team, developing the project, and learning
        new things along the way. We already had so much fun during testing, but
        seeing others enjoy creating music was the cherry on top.
      </p>
      <p>
        We had the opportunity to present the entire installation at Furtwangen
        University's Media Day and at the Web Audio Conference in Berlin. The
        project was also honored with the university's research award.
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import { useCurrentProject } from "@/composables/useCurrentProject";
import { Icon } from "@iconify/vue";

const project = useCurrentProject();
</script>

<style>
.blog-article h2 {
  margin-top: 5rem;
}

.blog-article > * + * {
  margin-top: 1.5rem;
}

.blog-article :is(h2, h3) + * {
  margin-top: 0.75rem;
}
</style>

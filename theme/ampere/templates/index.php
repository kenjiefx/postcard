<app plunc-app="app" class="width:24 height:24"></app>
<template plunc-name="app">
    <main plunc-component="App" class="width:24"></main>
</template>
<template plunc-name="App">
    <section plunc-if="state=='loading'" class="width:24 device-height:24">
        <!-- Apply loading screen here -->
        
    </section>
    <section plunc-if="state=='active'" class="width:24 height:24">
        Hello, Postcard!
    </section>
    <section plunc-if="state=='error'" class="width:24 height:24">
        An error occurred. Please try again later.
    </section>
</template>
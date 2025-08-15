# GitLab MR AutoNext

A small bookmarklet to automatically go to the next file when marking a file as viewed in GitLab Merge Requests with Single File mode active. This is a minor annoyance to me, as it requires extra mouse movements and clicks when reviewing merge requests with a lot of files.

## Usage

This is meant to be used as a bookmarklet.

### Creating the bookmarklet

1. Run `pnpm build`
2. Copy the output (`dist/index.iife.js`) to the URL part of a browser bookmark: (`javascript:<code>`)
3. Click the bookmark to run the code

### Using the bookmarklet

1. View a Merge Request on GitLab and go to the Changes tab
2. Enable the "Show one file at a time" option
3. Run the bookmarklet
4. Clicking on the "Viewed" checkbox will now automatically go to the next file


import gulp from "gulp";
import shell from "gulp-shell";

// Default task to build and serve with Parcel
gulp.task("default", shell.task(["parcel starter/index.html"]));

// Test task to run Mocha tests
gulp.task("test", shell.task(["mocha test/shuffle.js"]));

// Cypress task to run E2E tests
gulp.task("cypress", shell.task(["npx cypress run"]));

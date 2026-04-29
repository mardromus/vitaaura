import home from './home.js';
import about from './about.js';
import servicesBlog from './services-blog.js';
import rest from './rest.js';

/** @type {Record<string, string>} */
export default { ...home, ...about, ...servicesBlog, ...rest };

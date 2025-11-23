import { readFileSync } from 'fs';
import { join } from 'path';
import { Document } from '@langchain/core/documents';

/**
 * Loads the knowledge base README.md file and splits it into chunks
 */
export function loadKnowledgeBase(): Document[] {
  const knowledgeBasePath = join(__dirname, '../../knowledgeBase/README.md');
  
  try {
    const content = readFileSync(knowledgeBasePath, 'utf-8');
    
    // Split the document into chunks by sections (headers)
    const sections = content.split(/(?=^#+\s)/m);
    
    const documents: Document[] = sections
      .filter(section => section.trim().length > 0)
      .map((section, index) => {
        // Extract title from markdown header
        const titleMatch = section.match(/^#+\s+(.+)$/m);
        const title = titleMatch ? titleMatch[1].trim() : `Section ${index + 1}`;
        
        return new Document({
          pageContent: section.trim(),
          metadata: {
            source: 'knowledgeBase/README.md',
            title,
            sectionIndex: index,
          },
        });
      });
    
    return documents;
  } catch (error) {
    console.error('Error loading knowledge base:', error);
    throw new Error('Failed to load knowledge base');
  }
}


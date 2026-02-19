// display classified issues in a table n extjs
import React, { useState } from "react";

// Define the props for the ClassifiedIssues component
type ClassifiedIssuesProps = {
  issues: Array<{
    issue_url: string;
    issue_number: number;
    issue_state: string;
    issue_user: string;
    issue_title: string;
    issue_body: string;
    issue_label: string;
  }>;
};

const ClassifiedIssues: React.FC<ClassifiedIssuesProps> = ({ issues }) => {
  return (
    <div >
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">#</th>
            <th className="border border-gray-300 px-4 py-2">Title</th>
            <th className="border border-gray-300 px-4 py-2">State</th>
            <th className="border border-gray-300 px-4 py-2">User</th>
            <th className="border border-gray-300 px-4 py-2">URL</th>
            <th className="border border-gray-300 px-4 py-2">Label</th>
                </tr>
        </thead>
        <tbody>
          {issues.map((issue, index) => (
            <tr key={index}>
              <td className="border border-gray-300 px-4 py-2">{issue.issue_number}</td>
              <td className="border border-gray-300 px-4 py-2">{issue.issue_title}</td>
              <td className="border border-gray-300 px-4 py-2">{issue.issue_state}</td>
              <td className="border border-gray-300 px-4 py-2">{issue.issue_user}</td>
              <td className="border border-gray-300 px-4 py-2">
                <a
                  href={issue.issue_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 underline"
                >
                  Visit
                </a>
              </td>
              <td className="border border-gray-300 px-4 py-2">{issue.issue_label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClassifiedIssues;

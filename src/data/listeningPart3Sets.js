const q = (number, prompt, options, answer, group) => ({
  id: `listening-part3-${number}`,
  type: 'listening-comprehension',
  number,
  prompt,
  options: options.split('|'),
  answer,
  groupId: group,
  groupTitle: `Conversation ${group}`,
})

const rows = (data, setId) => data.map(([number, prompt, options, answer], index) => q(number, prompt, options, answer, `${setId}-group-${index === 0 ? 1 : Math.floor(index / 3) + 1}`))

const setOneRows = [
  [32, 'Where does the woman work?', 'At an electronics store|At a newspaper publisher|At a bank|At a hotel', 3],
  [33, 'Why is the man calling?', 'To update a mailing address|To complain about a billing error|To inquire about a job opening|To request a price estimate', 2],
  [34, 'What does the woman say she will do next?', 'Schedule an appointment|Talk to a coworker|Process a refund|Send some samples', 1],
  [35, 'What department do the speakers most likely work in?', 'Accounting|Research and development|Maintenance|Marketing', 0],
  [36, 'What problem does the woman mention?', 'A report has not been submitted|An invoice is not accurate|A policy has not been followed|An order has not been delivered', 2],
  [37, 'What does the man say he will do?', 'Delete an electronic file|Authorize a reimbursement|Set up a sales meeting|Review a spreadsheet', 1],
  [38, 'What industry do the speakers most likely work in?', 'Television|Fashion|Home furnishings|Advertising', 1],
  [39, 'What does the man suggest doing?', 'Providing tours of a facility|Opening a branch office|Designing special fabric|Installing brighter lights', 2],
  [40, 'What is the woman concerned about?', 'A plan would be time-consuming|A color is too bright|Some sales figures have declined|Some supplies will be expensive', 0],
  [41, 'What are the speakers planning?', 'A client visit|A health fair|A fund-raising dinner|A company outing', 3],
  [42, "What does the woman mean when she says, 'we’ve done that for three years in a row'?", 'She does not have much experience with a task|She thinks an activity has been popular|She does not want to repeat an activity|She does not need directions to a location', 2],
  [43, 'What does the man say he is concerned about?', 'The price of a class|The distance to a venue|Road closures|Scheduling conflicts', 0],
  [44, 'Where does the woman work?', 'At an amusement park|At a fitness center|At a bicycle-tour company|At an automobile dealership', 2],
  [45, 'Why is the man unable to make a reservation for next Thursday?', 'A calendar is fully booked|An employee is on vacation|Some roads will be closed|Some equipment will be replaced', 3],
  [46, 'What will the man most likely do next?', 'Pick up a brochure|Make a down payment|Provide a membership number|Write a customer review', 2],
  [47, 'How did the woman learn about a company’s products?', 'She saw an advertisement|She heard about them from a neighbor|She is a regular customer|She lives near the store', 0],
  [48, 'What does the man mention about the product?', 'It is inexpensive|It is easy to install|It decreases water use|It is available in many colors', 2],
  [49, 'What does the woman ask the man to do?', 'E-mail more information|Provide a cost estimate|Schedule a delivery|Call back later', 1],
  [50, 'What kind of business do the speakers most likely work for?', 'An automobile manufacturer|An insurance company|A county hospital|A construction firm', 1],
  [51, 'What problem do the women mention?', 'A building site did not pass an inspection|A vehicle needs to be repaired|Potential clients have not made a decision|Some vendors are making late deliveries', 2],
  [52, 'What does the man recommend?', 'Offering a discount|Changing suppliers|Forming a committee|Closing a branch', 0],
  [53, 'What problem does the woman mention?', 'A vehicle is out of service|An employee is late|A shipment was damaged|Traffic is heavy', 2],
  [54, 'Where do the speakers most likely work?', 'At a recording studio|At a catering company|At a radio station|At a car dealership', 1],
  [55, 'What does the man say he will do next?', 'Arrange for a car repair|Order some kitchen supplies|Carry some items|Offer a refund', 2],
  [56, "Why does the woman say, 'It’s not on Thursday'?", 'To indicate relief|To request an extension|To confirm availability|To express surprise', 3],
  [57, 'What problem does the woman mention?', 'She cannot access some data|She did not receive a travel reimbursement|A client is unavailable|Transportation is unreliable', 0],
  [58, 'What does the man say he will do?', 'Check a reservation|Contact a coworker|Print out a form|Review a document', 1],
  [62, 'Why does the man apologize?', 'He lost a key|He arrived late|He turned off some equipment|He forgot an instruction manual', 1],
  [63, 'According to the woman, why will the speakers be very busy today?', 'The agency is offering a discount|A new rental office is opening|There is a conference in town|A sporting event will take place', 2],
  [64, 'Look at the graphic. Where will the man go first?', 'Area 1|Area 2|Area 3|Area 4', 1],
  [65, 'Where does the conversation take place?', 'At a concert hall|At a museum|At a sports stadium|At a movie theater', 0],
  [66, 'Look at the graphic. Why is the woman’s ticket discounted?', 'It is a Monday|It is after 5 P.M.|She is a student|She is a member', 0],
  [67, 'What will the woman most likely do next?', 'Select a meeting time|Eat at a café|Go on a tour|Attend a lecture', 3],
  [68, 'Where does the conversation most likely take place?', 'At a café|At an electronics shop|At a stationery store|At a clothing store', 0],
  [69, 'Look at the graphic. How much will the man save on his purchase?', '5%|3%|7%|2%', 3],
  [70, 'What does the man say he will do later today?', 'Call a business|Return some merchandise|Fill out an online survey|Hang up some posters', 0],
]

const setTwoRows = setOneRows.filter(([number]) => number <= 55)

export const listeningPart3Sets = [
  { id: 'listening-part3-set-1', title: 'Đề 01', label: '12 bài nghe · Câu 32–70 (bỏ nhóm thiếu Câu 61)', color: 'coral', questions: rows(setOneRows, 'set-1') },
  { id: 'listening-part3-set-2', title: 'Đề 02', label: 'Đề 02 · 8 bài nghe có dữ liệu · Câu 32–55', color: 'mint', questions: rows(setTwoRows, 'set-2') },
]
